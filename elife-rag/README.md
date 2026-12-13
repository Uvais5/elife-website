---
title: eLife Clinic RAG & VLM Recommender
emoji: "\u2695\uFE0F"
colorFrom: blue
colorTo: indigo
sdk: docker
app_port: 7860
pinned: false
---

# eLife Clinic Hybrid RAG, VLM & Product Recommendation Engine

Microservice powering problem-to-solution & Official Online Shop recommendations for **eLife Clinic Japan** (`elife.clinic/en` & `shop.elife.clinic/en`).

## Architecture Highlights
- **Embeddings & Hybrid Retrieval:** `BAAI/bge-small-en-v1.5` dense vectors (precomputed to `data/embeddings.npy` for `<1s` startup) fused with BM25, TF-IDF cosine, and a symptom-to-solution `PROBLEM_GRAPH`.
- **Chunking:** Atomic 1-entity-per-chunk (`100–250` tokens) for all 11 categories, 56 treatments, 24 shop SKUs, 10 partner firms, and 6 FAQs, plus heading-split overlapping chunks (`~250–350` tokens) for company policies and clinical research notes (`155` total documents).
- **Groq Inference & VLM:**
  - Synthesis: `llama-3.3-70b-versatile`
  - Multi-turn Query Rewriter: `llama-3.1-8b-instant`
  - Optional Photo Visual Triage (non-diagnostic): `meta-llama/llama-4-scout-17b-16e-instruct` (EXIF stripped in-memory; never saved to disk)
- **Memory & Caching:** Stateless sliding-window conversation history passed from Next.js `sessionStorage` + in-memory `cachetools.TTLCache` (`6h` TTL) for single-turn text queries.

## API Endpoints
- `GET /` — Gradio Multimodal Chat UI
- `GET /health` — Engine status, model modes, cache metrics & catalog counts
- `GET /api/catalog` — Chunking policy, concerns, categories & stats
- `POST /api/recommend` (and `/api/chat`) — JSON recommendations `{ query, top_k?, history?, image_base64? }`
- `POST /api/cache/clear` — Clear TTL query cache

## Local Setup (.venv)
```powershell
# 1. Refresh grounded knowledge base from src/data/elifeData.ts
node scripts/build_kb.mjs

# 2. Add your GROQ_API_KEY in elife-rag/.env (and root .env)

# 3. Run RAG evaluation suite
.\.venv\Scripts\python.exe eval\evaluate_rag.py

# 4. Start local FastAPI + Gradio server on port 7860
.\.venv\Scripts\uvicorn.exe app:app --host 0.0.0.0 --port 7860
```

## Deploying to Hugging Face Spaces
1. Create a new Space on Hugging Face with **SDK: Docker**.
2. Upload the contents of `elife-rag/` (do not upload `.venv/` or `.env`).
3. Add `GROQ_API_KEY` under **Space Settings -> Variables and secrets**.
4. Point the root Next.js `.env` `ELIFE_RAG_API_URL` to `https://<your-user>-<your-space>.hf.space`.
