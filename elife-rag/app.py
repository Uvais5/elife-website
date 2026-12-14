import base64
import os
from pathlib import Path
from typing import Literal, Optional

try:
    import gradio as gr
    HAS_GRADIO = True
except Exception:
    gr = None
    HAS_GRADIO = False

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from rag_engine import ElifeRagEngine


app = FastAPI(
    title="eLife Clinic RAG, VLM & Product Recommendation API",
    description=(
        "Hybrid RAG (BGE + BM25 + TF-IDF), Groq LLM/VLM Triage, Sliding-Memory Query Rewriter & TTL Cache "
        "for elife.clinic/en and shop.elife.clinic/en. Hosted on Hugging Face Spaces."
    ),
    version="2.0.0",
)

allowed_origins = os.getenv("ELIFE_ALLOWED_ORIGINS", "*").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in allowed_origins if o.strip()] or ["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

engine = ElifeRagEngine()
startup_eval_metrics = engine.run_startup_eval()


class HistoryTurn(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(..., max_length=2000)


class RecommendRequest(BaseModel):
    query: str = Field(..., min_length=1, max_length=1500)
    top_k: Optional[int] = Field(default=8, ge=1, le=20)
    history: Optional[list[HistoryTurn]] = Field(default=None)
    image_base64: Optional[str] = Field(default=None)


@app.get("/health")
def health():
    return {
        "status": "ok",
        "retrieval_mode": engine.retrieval_mode,
        "embeddings_disk_cached": engine.embeddings_from_disk_cache,
        "groq_configured": bool(os.getenv("GROQ_API_KEY", "").strip()),
        "groq_model": os.getenv("ELIFE_GROQ_MODEL", "qwen/qwen3.8-27b"),
        "vlm_model": os.getenv(
            "ELIFE_GROQ_VLM_MODEL", "qwen/qwen3.8-27b"
        ),
        "startup_eval": startup_eval_metrics,
        "cache": {
            "entries": len(engine.query_cache),
            "hits": engine.cache_hits,
            "misses": engine.cache_misses,
        },
        "stats": engine.kb.get("stats", {}),
    }


@app.get("/api/catalog")
def catalog_summary():
    return {
        "stats": engine.kb.get("stats", {}),
        "chunkingPolicy": engine.kb.get("chunkingPolicy", {}),
        "shopConcerns": engine.kb.get("shopConcerns", []),
        "shopCategories": engine.kb.get("shopCategories", []),
    }


@app.post("/api/cache/clear")
def clear_cache():
    cleared = engine.clear_cache()
    return {"cleared_entries": cleared}


@app.post("/api/recommend")
@app.post("/api/chat")
def recommend_products(req: RecommendRequest):
    hist_dicts = (
        [{"role": h.role, "content": h.content} for h in req.history]
        if req.history
        else None
    )
    return engine.recommend(
        query=req.query,
        top_k=req.top_k or 8,
        history=hist_dicts,
        image_base64=req.image_base64,
    )


def _extract_gradio_history(history: list) -> list[dict[str, str]]:
    turns: list[dict[str, str]] = []
    for item in history or []:
        if isinstance(item, dict) and item.get("role") in ("user", "assistant"):
            content = item.get("content", "")
            if isinstance(content, str) and content.strip():
                turns.append({"role": item["role"], "content": content})
        elif isinstance(item, (list, tuple)) and len(item) == 2:
            u, a = item
            if isinstance(u, str) and u.strip():
                turns.append({"role": "user", "content": u})
            if isinstance(a, str) and a.strip():
                turns.append({"role": "assistant", "content": a})
    return turns[-6:]


def gradio_respond(message, history: list):
    image_b64 = None
    if isinstance(message, dict):
        text = str(message.get("text") or "Analyze this image for matching eLife care options").strip()
        files = message.get("files") or []
        if files:
            first_file = files[0]
            file_path = first_file.get("path") if isinstance(first_file, dict) else str(first_file)
            if file_path and Path(file_path).is_file():
                image_b64 = base64.b64encode(Path(file_path).read_bytes()).decode("ascii")
    else:
        text = str(message or "").strip()

    hist_turns = _extract_gradio_history(history)
    res = engine.recommend(query=text, history=hist_turns, image_base64=image_b64)

    lines = [res["answer"], ""]
    if res.get("visual_triage"):
        vt = res["visual_triage"]
        tags = ", ".join(vt.get("visual_tags", []))
        if tags:
            lines.append(f"_Visual Triage Tags (Non-Diagnostic): {tags}_")
            lines.append("")

    if res["matched_solutions"]:
        lines.append("### Matching Solution Pages")
        for s in res["matched_solutions"]:
            lines.append(f"- **{s['name']}** ({s['subtitle']}) — `{s['route']}` · {s['priceNote']}")
        lines.append("")

    if res["recommended_medical_products"]:
        lines.append("### Recommended Medical Options (Doctor Evaluation Required)")
        for m in res["recommended_medical_products"]:
            lines.append(f"- **{m['title']}** ({m['group']}) — {m['price']}")
        lines.append("")

    if res["recommended_shop_products"]:
        lines.append("### Official Shop Skincare & Supplements (Non-Prescription)")
        for p in res["recommended_shop_products"]:
            lines.append(f"- **{p['name']}** ({p['brand']}) — {p['price']}")

    meta_note = f"\n<sub>Mode: `{res['generator_mode']}` | Retrieval: `{res['retrieval_mode']}` | Cache hit: `{res['cache_hit']}`</sub>"
    lines.append(meta_note)
    return "\n".join(lines)


if HAS_GRADIO and gr is not None:
    demo = gr.ChatInterface(
        fn=gradio_respond,
        multimodal=True,
        title="eLife Clinic AI Care, VLM & Product Recommendation RAG",
        description=(
            "Describe your health/skin concern or upload an image for visual triage (non-diagnostic). "
            "Powered by Hybrid BGE+BM25+TF-IDF Retrieval, Groq LLM/VLM, and eLife Clinic Japan catalog grounding."
        ),
        examples=[
            {"text": "I am losing hair at my crown, what treatments do you recommend?"},
            {"text": "What options do you have for acne scars, dark spots and melasma?"},
            {"text": "I want medical weight loss options like GLP-1"},
            {"text": "Looking for non-prescription vitamin or placenta anti-aging supplements"},
            {"text": "I have seasonal cedar pollen allergies / hay fever"},
        ],
    )
    app = gr.mount_gradio_app(app, demo, path="/")
else:
    @app.get("/")
    def root():
        return {
            "service": "eLife Clinic RAG & VLM API",
            "status": "ok",
            "docs": "/docs",
            "health": "/health",
            "recommend": "POST /api/recommend",
        }
