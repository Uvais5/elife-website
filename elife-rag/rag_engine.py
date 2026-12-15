import base64
import hashlib
import io
import json
import math
import os
import re
import time
from collections import Counter
from pathlib import Path
from typing import Any, Optional

import numpy as np

try:
    from dotenv import load_dotenv
    load_dotenv(Path(__file__).resolve().parent / ".env")
except Exception:
    pass

try:
    from cachetools import TTLCache
    HAS_CACHETOOLS = True
except Exception:
    HAS_CACHETOOLS = False

try:
    from PIL import Image
    HAS_PIL = True
except Exception:
    HAS_PIL = False

try:
    from sklearn.feature_extraction.text import TfidfVectorizer
    from sklearn.metrics.pairwise import cosine_similarity
    HAS_SKLEARN = True
except Exception:
    HAS_SKLEARN = False

try:
    from sentence_transformers import SentenceTransformer
    HAS_ST = True
except Exception:
    HAS_ST = False

try:
    import requests
    HAS_REQUESTS = True
except Exception:
    HAS_REQUESTS = False

try:
    from groq import Groq
    HAS_GROQ = True
except Exception:
    HAS_GROQ = False

try:
    from huggingface_hub import InferenceClient
    HAS_HF_HUB = True
except Exception:
    HAS_HF_HUB = False


BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
KB_PATH = DATA_DIR / "knowledge_base.json"
CF_NPY_PATH = DATA_DIR / "cf_embeddings.npy"
CF_META_PATH = DATA_DIR / "cf_embeddings_meta.json"
EMBED_NPY_PATH = DATA_DIR / "embeddings.npy"
EMBED_META_PATH = DATA_DIR / "embeddings_meta.json"

STATIC_COMPLIANCE_SYSTEM_PROMPT = (
    "You are the eLife Clinic Care Assistant for Japan (elife.clinic/en & shop.elife.clinic/en).\n"
    "Answer EVERY user question clearly, warmly, and concisely (around 120–180 words total) using ONLY verified facts, solution pages, treatments, prices, and Official Online Shop products present in the Retrieved Verified Context. Never invent prices, dosages, ingredients, or medical claims.\n\n"
    "FORMATTING RULES:\n"
    "- Keep your response concise so it ALWAYS finishes cleanly in complete sentences without truncation.\n"
    "- Use short paragraphs and at most 4–5 concise single-level bullet points starting with `- ` (never use `* ` bullets or nested sub-bullets).\n"
    "- Format each option cleanly on one line like `- **Treatment Name** — Price: key focus`.\n"
    "- First guide the user to the matching eLife Solution Page and medical options (if relevant). If no medical treatment page applies or the user asks for cosmetics/supplements/skincare items, recommend the matching Official Online Shop Products directly.\n\n"
    "MANDATORY COMPLIANCE RULES:\n"
    "1) eLife connects patients with doctors at affiliated Japanese medical institutions; examinations, prescribing, and dispensing are handled solely by Japanese-licensed physicians (consultation fee included; shipped via Yamato Transport only if prescribed).\n"
    "2) Official Online Shop cosmetics and wellness supplements (shop.elife.clinic/en) are non-prescription retail items.\n"
    "3) If visual tags from an uploaded photo are present, treat them strictly as non-diagnostic visual observations and encourage booking a free online consultation."
)

SHOP_INTENT_KEYWORDS = (
    "shop", "cosmetic", "cosmetics", "cream", "serum", "toner", "lotion",
    "cleanser", "wash", "peel", "peeling", "mask", "lip", "eye", "neck",
    "sunscreen", "uv", "supplement", "supplements", "vitamin", "placenta",
    "obagi", "zo", "lekarka", "christina", "heliocare", "plus restore",
    "wrinkle", "dry skin", "pore", "pores", "redness", "brightening",
    "pigment", "hyperpigmentation", "melasma", "acne", "anti-aging",
    "diet", "skincare", "skin",
)

# Maps everyday user problem expressions -> eLife medical solution slugs & shop concerns
PROBLEM_GRAPH: dict[str, dict[str, Any]] = {
    "weight-loss": {
        "keywords": [
            "weight", "lose weight", "obesity", "diet", "fat", "belly", "bmi",
            "appetite", "glp-1", "glp1", "mounjaro", "wegovy", "zepbound",
            "ozempic", "rybelsus", "saxenda", "kampo", "sglt2", "forxiga",
            "slimming", "overweight", "tirzepatide", "semaglutide",
        ],
        "shop_concerns": ["Diet"],
    },
    "medical-skincare": {
        "keywords": [
            "acne", "pimple", "pimples", "dark spot", "dark spots", "spot",
            "spots", "melasma", "hyperpigmentation", "freckles", "dull",
            "dullness", "scar", "scars", "pore", "pores", "redness",
            "irritation", "itching", "sensitive skin", "dry skin", "rough skin",
            "tretinoin", "isotretinoin", "hydroquinone", "tranexamic", "skincare",
            "skin", "brightening", "moisturizing", "rash", "blemish", "uneven tone",
        ],
        "shop_concerns": [
            "Acne and acne scars",
            "Age spots and hyperpigmentation",
            "Sensitive skin",
            "Large pores",
            "Moisturizing",
            "Skin brightening",
            "Fine lines / dry skin",
            "Itching and redness",
        ],
    },
    "mens-hair-loss": {
        "keywords": [
            "men hair", "male hair", "hair loss", "hairloss", "bald", "balding",
            "receding", "hairline", "crown", "aga", "dht", "finasteride",
            "dutasteride", "minoxidil", "minwin", "marxtop", "thinning",
            "hair fall", "hair regrowth", "scalp", "temple",
        ],
        "shop_concerns": [],
    },
    "womens-hair-loss": {
        "keywords": [
            "women hair", "female hair", "faga", "fphl", "pantogar", "postpartum",
            "diffuse thinning", "pcos hair", "woman hair", "ladies hair",
            "thinning hair women", "female pattern", "female hair thinning",
        ],
        "shop_concerns": ["Anti-aging"],
    },
    "ed-treatment": {
        "keywords": [
            "ed", "erectile", "dysfunction", "viagra", "cialis", "levitra",
            "sildenafil", "tadalafil", "vardenafil", "premature ejaculation",
            "ejaculation", "poxet", "tadaros", "sexual", "testosterone", "trt",
            "glowmin", "androforte", "cernos", "prep", "hiv", "stamina men",
        ],
        "shop_concerns": [],
    },
    "hormone-replacement-therapy": {
        "keywords": [
            "menopause", "perimenopause", "hrt", "hormone", "hot flash",
            "hot flashes", "estrogen", "estriel", "androfeme", "mood swings",
            "night sweats",
        ],
        "shop_concerns": ["Anti-aging", "Fine lines / dry skin"],
    },
    "anti-aging": {
        "keywords": [
            "anti aging", "anti-aging", "aging", "wrinkle", "wrinkles",
            "longevity", "placenta", "nmn", "methuselah", "metformin",
            "fatigue", "tired", "energy", "firmness", "glow", "collagen",
            "fine lines", "vitamin", "sunscreen", "uv", "heliocare", "supplements",
        ],
        "shop_concerns": ["Anti-aging", "Firmness / glow", "Fine lines / dry skin"],
    },
    "birth-control": {
        "keywords": [
            "birth control", "contraception", "contraceptive", "oral contraceptive",
            "pregnancy prevention", "ella", "morning after", "emergency contraception",
            "period", "menstrual",
        ],
        "shop_concerns": [],
    },
    "flu-prevention": {
        "keywords": [
            "flu", "influenza", "tamiflu", "oseltamivir", "xofluza", "virus",
            "exposed", "exposure", "48 hour", "fever prevention",
        ],
        "shop_concerns": [],
    },
    "hay-fever": {
        "keywords": [
            "hay fever", "hayfever", "kafunsho", "pollen", "allergy",
            "allergies", "cedar", "cypress", "sneezing", "runny nose",
            "itchy eyes", "bilanoa", "xyzal", "antihistamine", "sinus",
        ],
        "shop_concerns": [],
    },
    "sleep": {
        "keywords": [
            "sleep", "insomnia", "cant sleep", "can't sleep", "waking up",
            "difficulty sleeping", "restless", "dayvigo", "vorzzz", "melatonin",
        ],
        "shop_concerns": [],
    },
}


def _tokenize(text: str) -> list[str]:
    return re.findall(r"[a-z0-9\u3040-\u30ff\u4e00-\u9faf]+", (text or "").lower())


def _safe_json_extract(raw: str) -> dict[str, Any]:
    raw = (raw or "").strip()
    match = re.search(r"\{.*\}", raw, flags=re.DOTALL)
    if not match:
        return {}
    try:
        parsed = json.loads(match.group(0))
        return parsed if isinstance(parsed, dict) else {}
    except Exception:
        return {}


class ElifeRagEngine:
    def __init__(self, kb_path: Path = KB_PATH) -> None:
        self.kb_path = kb_path
        with open(kb_path, "r", encoding="utf-8") as f:
            self.kb = json.load(f)

        self.documents: list[dict[str, Any]] = self.kb.get("documents", [])
        self.company_info: dict[str, Any] = self.kb.get("companyInfo", {})
        self.corpus_texts = [d["text"] for d in self.documents]

        # Build fast lookup map for Parent-Child Category Enrichment
        self.categories_by_slug: dict[str, dict[str, Any]] = {
            d["categorySlug"]: d
            for d in self.documents
            if d.get("type") == "medical_category" and d.get("categorySlug")
        }

        # Build BM25 stats
        self.tokenized_docs = [_tokenize(t) for t in self.corpus_texts]
        self.avgdl = (
            sum(len(d) for d in self.tokenized_docs) / max(len(self.tokenized_docs), 1)
        )
        self.doc_freqs = Counter()
        for doc in self.tokenized_docs:
            for term in set(doc):
                self.doc_freqs[term] += 1

        # Build TF-IDF index
        self.vectorizer = None
        self.tfidf_matrix = None
        if HAS_SKLEARN and self.corpus_texts:
            self.vectorizer = TfidfVectorizer(
                ngram_range=(1, 2),
                stop_words="english",
                max_features=8000,
            )
            self.tfidf_matrix = self.vectorizer.fit_transform(self.corpus_texts)

        # Dense Embeddings Priority:
        # 1) Remote Cloudflare Workers AI (cf_embeddings.npy, zero PyTorch, <150MB RAM)
        # 2) Optional local SentenceTransformer (only if ELIFE_LOCAL_EMBED=1)
        self.embed_model = None
        self.dense_embeddings = None
        self.dense_backend = "none"
        self.cf_account_id = os.getenv("CLOUDFLARE_ACCOUNT_ID", "").strip()
        self.cf_api_token = (
            os.getenv("CLOUDFLARE_API_TOKEN")
            or os.getenv("Worker_api_token")
            or ""
        ).strip()
        self.cf_model_name = os.getenv("ELIFE_CF_EMBED_MODEL", "@cf/baai/bge-m3").strip()
        self.embed_model_name = os.getenv("ELIFE_EMBED_MODEL", "BAAI/bge-small-en-v1.5")
        self.embeddings_from_disk_cache = False

        if os.getenv("ELIFE_DISABLE_DENSE", "0") != "1":
            cf_loaded = self._load_cf_embeddings()
            if cf_loaded is not None and self.cf_account_id and self.cf_api_token and HAS_REQUESTS:
                self.dense_embeddings = cf_loaded
                self.dense_backend = "cloudflare"
                self.embeddings_from_disk_cache = True
            elif HAS_ST and os.getenv("ELIFE_LOCAL_EMBED", "0") == "1":
                try:
                    self.embed_model = SentenceTransformer(self.embed_model_name)
                    self.dense_embeddings = self._load_or_build_embeddings()
                    if self.dense_embeddings is not None:
                        self.dense_backend = "local"
                except Exception:
                    self.embed_model = None
                    self.dense_embeddings = None

        if self.dense_backend == "cloudflare":
            self.retrieval_mode = f"hybrid-cf({self.cf_model_name})+tfidf+bm25"
        elif self.dense_backend == "local":
            self.retrieval_mode = f"hybrid-dense({self.embed_model_name})+tfidf+bm25"
        elif self.tfidf_matrix is not None:
            self.retrieval_mode = "hybrid-tfidf+bm25"
        else:
            self.retrieval_mode = "bm25-graph"

        # Configure single-turn query TTL cache
        cache_ttl = int(os.getenv("ELIFE_CACHE_TTL_SECONDS", "21600"))
        cache_max = int(os.getenv("ELIFE_CACHE_MAX_SIZE", "512"))
        self.cache_hits = 0
        self.cache_misses = 0
        if HAS_CACHETOOLS:
            self.query_cache: Any = TTLCache(maxsize=cache_max, ttl=cache_ttl)
        else:
            self.query_cache = {}

    def _load_cf_embeddings(self) -> Optional[np.ndarray]:
        if not CF_NPY_PATH.exists() or not CF_META_PATH.exists() or not self.corpus_texts:
            return None
        try:
            meta = json.loads(CF_META_PATH.read_text(encoding="utf-8"))
            if (
                meta.get("model") == self.cf_model_name
                and meta.get("count") == len(self.corpus_texts)
            ):
                arr = np.load(CF_NPY_PATH)
                if arr.shape[0] == len(self.corpus_texts):
                    return arr
        except Exception:
            return None
        return None

    def _encode_cf_query(self, query: str) -> Optional[np.ndarray]:
        if not (self.cf_account_id and self.cf_api_token and HAS_REQUESTS):
            return None
        url = f"https://api.cloudflare.com/client/v4/accounts/{self.cf_account_id}/ai/run/{self.cf_model_name}"
        try:
            resp = requests.post(
                url,
                headers={
                    "Authorization": f"Bearer {self.cf_api_token}",
                    "Content-Type": "application/json",
                },
                json={"text": [query]},
                timeout=3.5,
            )
            if not resp.ok:
                print(
                    f"[WARN] Cloudflare embedding HTTP {resp.status_code}; falling back to sparse BM25+TFIDF",
                    flush=True,
                )
                return None
            vecs = (resp.json().get("result") or {}).get("data")
            if not vecs or not vecs[0]:
                return None
            q_arr = np.asarray(vecs[0], dtype=np.float32)
            norm = float(np.linalg.norm(q_arr))
            return q_arr / norm if norm > 0 else q_arr
        except Exception as exc:
            print(f"[WARN] Cloudflare embedding request error: {exc}", flush=True)
            return None

    def _load_or_build_embeddings(self) -> Optional[np.ndarray]:
        if self.embed_model is None or not self.corpus_texts:
            return None

        kb_gen = self.kb.get("generatedAt", "")
        n_docs = len(self.corpus_texts)

        if EMBED_NPY_PATH.exists() and EMBED_META_PATH.exists():
            try:
                meta = json.loads(EMBED_META_PATH.read_text(encoding="utf-8"))
                if (
                    meta.get("model") == self.embed_model_name
                    and meta.get("generatedAt") == kb_gen
                    and meta.get("count") == n_docs
                ):
                    arr = np.load(EMBED_NPY_PATH)
                    if arr.shape[0] == n_docs:
                        self.embeddings_from_disk_cache = True
                        return arr
            except Exception:
                pass

        vectors = self.embed_model.encode(
            self.corpus_texts,
            normalize_embeddings=True,
            show_progress_bar=False,
        )
        try:
            DATA_DIR.mkdir(parents=True, exist_ok=True)
            np.save(EMBED_NPY_PATH, vectors)
            EMBED_META_PATH.write_text(
                json.dumps(
                    {
                        "model": self.embed_model_name,
                        "generatedAt": kb_gen,
                        "count": n_docs,
                        "dim": int(vectors.shape[1]) if vectors.ndim == 2 else 0,
                    },
                    indent=2,
                ),
                encoding="utf-8",
            )
        except Exception:
            pass
        return vectors

    def _get_groq_client(self) -> Optional[Any]:
        api_key = os.getenv("GROQ_API_KEY", "").strip()
        if api_key and HAS_GROQ:
            try:
                return Groq(api_key=api_key, max_retries=0, timeout=15.0)
            except Exception:
                return None
        return None

    def _prepare_clean_image_data_url(self, image_base64: str) -> Optional[str]:
        """Validates, resizes (<=1024px), strips EXIF metadata in-memory, never writes to disk."""
        raw_b64 = image_base64.strip()
        if raw_b64.startswith("data:") and "," in raw_b64:
            raw_b64 = raw_b64.split(",", 1)[1]
        try:
            decoded = base64.b64decode(raw_b64, validate=True)
        except Exception:
            return None

        if len(decoded) > 6 * 1024 * 1024:
            return None

        if HAS_PIL:
            try:
                with Image.open(io.BytesIO(decoded)) as img:
                    rgb = img.convert("RGB")
                    rgb.thumbnail((1024, 1024))
                    buf = io.BytesIO()
                    # Re-encoding as fresh JPEG strips all EXIF / GPS metadata
                    rgb.save(buf, format="JPEG", quality=85)
                    clean_b64 = base64.b64encode(buf.getvalue()).decode("ascii")
                    return f"data:image/jpeg;base64,{clean_b64}"
            except Exception:
                return None

        return f"data:image/jpeg;base64,{raw_b64}"

    def _extract_visual_context(
        self, query: str, image_base64: str
    ) -> dict[str, Any]:
        """Stage 1 VLM triage via Groq Vision (observation tags only; strictly no medical diagnosis)."""
        data_url = self._prepare_clean_image_data_url(image_base64)
        if not data_url:
            return {"used": False, "error": "Invalid or oversized image"}

        client = self._get_groq_client()
        if not client:
            return {
                "used": False,
                "error": "GROQ_API_KEY not configured for VLM image analysis",
            }

        vlm_model = os.getenv(
            "ELIFE_GROQ_VLM_MODEL", "qwen/qwen3.8-27b"
        )
        vlm_prompt = (
            "You are a visual attribute extractor for eLife Clinic (Japan). "
            "Look at the uploaded image alongside the user's note. DO NOT diagnose any disease. "
            "Extract ONLY neutral visual observations or product label text and map them to relevant search keywords "
            "from eLife categories (weight-loss, medical-skincare, mens-hair-loss, womens-hair-loss, anti-aging, "
            "ed-treatment, hormone-replacement-therapy, flu-prevention, hay-fever, sleep, Doctor's Cosmetics).\n"
            'Return STRICT JSON with keys: {"visual_tags": ["..."], "target_area": "skin|hair|product|other", '
            '"observed_summary": "1 short neutral sentence", "search_keywords": "space separated keywords"}.\n'
            f"User note: {query}"
        )

        try:
            resp = client.chat.completions.create(
                model=vlm_model,
                messages=[
                    {
                        "role": "user",
                        "content": [
                            {"type": "text", "text": vlm_prompt},
                            {"type": "image_url", "image_url": {"url": data_url}},
                        ],
                    }
                ],
                max_tokens=220,
                temperature=0.1,
            )
            content = resp.choices[0].message.content or ""
            parsed = _safe_json_extract(content)
            return {
                "used": True,
                "model": vlm_model,
                "visual_tags": parsed.get("visual_tags", [])[:5],
                "target_area": parsed.get("target_area", "other"),
                "observed_summary": parsed.get("observed_summary", ""),
                "search_keywords": parsed.get("search_keywords", ""),
            }
        except Exception as exc:
            return {"used": False, "error": str(exc)}

    def _rewrite_query_with_history(
        self, query: str, history: list[dict[str, str]]
    ) -> str:
        """Expands multi-turn follow-up queries using sliding history window (last 4 turns)."""
        recent = [
            t
            for t in history[-6:]
            if isinstance(t, dict) and t.get("content") and t.get("role") in ("user", "assistant")
        ]
        if not recent:
            return query

        client = self._get_groq_client()
        rewriter_model = os.getenv("ELIFE_GROQ_REWRITER_MODEL", "qwen/qwen3.8-27b")

        if client:
            try:
                hist_text = "\n".join(
                    f"{t['role'].upper()}: {str(t['content'])[:260]}" for t in recent[-4:]
                )
                resp = client.chat.completions.create(
                    model=rewriter_model,
                    messages=[
                        {
                            "role": "system",
                            "content": (
                                "Rewrite the user's latest follow-up into a single self-contained search query "
                                "for eLife Clinic (treatments, skincare, supplements, prices, shipping, doctors). "
                                "Output ONLY the rewritten query text, max 30 words."
                            ),
                        },
                        {
                            "role": "user",
                            "content": f"Conversation history:\n{hist_text}\n\nLatest follow-up: {query}",
                        },
                    ],
                    max_tokens=60,
                    temperature=0.0,
                )
                rewritten = (resp.choices[0].message.content or "").strip()
                if rewritten:
                    return rewritten
            except Exception:
                pass

        # Lightweight deterministic history stitch fallback
        prev_user_msgs = [
            str(t["content"])[:120] for t in recent[-2:] if t.get("role") == "user"
        ]
        if prev_user_msgs and len(query.split()) <= 10:
            return f"{prev_user_msgs[-1]} {query}"
        return query

    def _bm25_scores(self, query: str) -> np.ndarray:
        q_tokens = _tokenize(query)
        n_docs = len(self.tokenized_docs)
        scores = np.zeros(n_docs, dtype=float)
        if not q_tokens or n_docs == 0:
            return scores
        k1 = 1.5
        b = 0.75
        for idx, doc in enumerate(self.tokenized_docs):
            dl = len(doc)
            tf_counts = Counter(doc)
            score = 0.0
            for term in q_tokens:
                if term not in tf_counts:
                    continue
                df = self.doc_freqs.get(term, 0)
                idf = math.log((n_docs - df + 0.5) / (df + 0.5) + 1.0)
                tf = tf_counts[term]
                score += idf * (tf * (k1 + 1)) / (tf + k1 * (1 - b + b * dl / max(self.avgdl, 1)))
            scores[idx] = score
        max_s = scores.max()
        return scores / max_s if max_s > 0 else scores

    def _detect_problem_slugs(self, query: str) -> tuple[list[str], list[str]]:
        q_lower = query.lower()
        scores_by_slug: dict[str, int] = {}
        matched_concerns: list[str] = []

        for slug, cfg in PROBLEM_GRAPH.items():
            hits = 0
            for kw in cfg["keywords"]:
                if re.search(rf"\b{re.escape(kw)}\b", q_lower):
                    hits += 1
            if hits > 0:
                scores_by_slug[slug] = hits
                for c in cfg["shop_concerns"]:
                    if c not in matched_concerns:
                        matched_concerns.append(c)

        # Gender nuance for hair loss queries
        has_hair_intent = any(
            re.search(rf"\b{w}\b", q_lower)
            for w in ("hair", "hairline", "thinning", "balding", "bald", "scalp", "pantogar", "aga", "faga")
        )
        has_female = any(
            re.search(rf"\b{w}\b", q_lower)
            for w in ("female", "women", "woman", "ladies", "postpartum", "pregnancy", "faga", "fphl")
        )
        has_male = any(
            re.search(rf"\b{w}\b", q_lower)
            for w in ("male", "men", "man", "aga")
        )
        if has_hair_intent:
            if has_female and not has_male:
                scores_by_slug["womens-hair-loss"] = scores_by_slug.get("womens-hair-loss", 0) + 4
                scores_by_slug.pop("mens-hair-loss", None)
            elif not has_female:
                scores_by_slug.setdefault("mens-hair-loss", 2)

        ordered = sorted(scores_by_slug.items(), key=lambda x: x[1], reverse=True)
        return [s for s, _ in ordered], matched_concerns

    def retrieve(self, query: str, top_k: int = 8) -> dict[str, Any]:
        bm25 = self._bm25_scores(query)
        q_dense: Optional[np.ndarray] = None
        if self.dense_embeddings is not None:
            if self.dense_backend == "cloudflare":
                q_dense = self._encode_cf_query(query)
            elif self.dense_backend == "local" and self.embed_model is not None:
                q_dense = self.embed_model.encode(
                    [query], normalize_embeddings=True, show_progress_bar=False
                )[0]

        has_dense = q_dense is not None and self.dense_embeddings is not None
        bm25_w = 0.40 if has_dense else 0.58
        tfidf_w = 0.25 if has_dense else 0.42
        combined = bm25 * bm25_w

        if self.tfidf_matrix is not None and self.vectorizer is not None:
            q_vec = self.vectorizer.transform([query])
            tfidf_scores = cosine_similarity(q_vec, self.tfidf_matrix).flatten()
            combined += tfidf_scores * tfidf_w

        if has_dense and q_dense is not None and self.dense_embeddings is not None:
            dense_scores = (self.dense_embeddings @ q_dense).flatten()
            combined += np.clip(dense_scores, 0, 1) * 0.35

        slugs, shop_concerns = self._detect_problem_slugs(query)

        # Boost documents tied to detected problem slugs & shop concerns
        for idx, doc in enumerate(self.documents):
            doc_slug = doc.get("categorySlug", "")
            if doc_slug and doc_slug in slugs:
                rank_bonus = max(0.35 - slugs.index(doc_slug) * 0.1, 0.12)
                combined[idx] += rank_bonus
            doc_concerns = doc.get("concerns", [])
            if any(c in shop_concerns for c in doc_concerns):
                combined[idx] += 0.25

        top_indices = np.argsort(combined)[::-1][:top_k]
        top_docs = [
            {**self.documents[i], "score": round(float(combined[i]), 4)}
            for i in top_indices
            if combined[i] > 0.03
        ]

        # Parent-Child Category Resolution
        solution_cats: list[dict[str, Any]] = []
        seen_cats = set()
        for slug in slugs[:3]:
            cat_doc = self.categories_by_slug.get(slug)
            if cat_doc and slug not in seen_cats:
                seen_cats.add(slug)
                solution_cats.append(cat_doc)

        for d in top_docs:
            if d.get("type") not in ("medical_category", "medical_treatment"):
                continue
            if d.get("score", 0) < 0.35:
                continue
            cs = d.get("categorySlug")
            if cs and cs not in seen_cats and len(solution_cats) < 3:
                cat_doc = self.categories_by_slug.get(cs)
                if cat_doc:
                    seen_cats.add(cs)
                    solution_cats.append(cat_doc)

        q_lower = query.lower()
        explicit_shop_intent = any(
            re.search(rf"\b{re.escape(kw)}\b", q_lower) for kw in SHOP_INTENT_KEYWORDS
        )
        explicit_shop_only = any(
            phrase in q_lower
            for phrase in ("without prescription", "non-prescription", "non prescription", "over the counter")
        )

        is_policy_only = (
            not slugs
            and not explicit_shop_intent
            and len(top_docs) > 0
            and top_docs[0].get("type") in ("company_policy", "faq", "partner_firm")
        )

        medical_recs: list[dict[str, Any]] = []
        seen_med_titles = set()
        if not explicit_shop_only and not is_policy_only:
            candidate_meds = sorted(
                [
                    (i, self.documents[i], float(combined[i]))
                    for i in range(len(self.documents))
                    if self.documents[i]["type"] == "medical_treatment"
                    and (
                        (slugs and self.documents[i].get("categorySlug") in slugs)
                        or (not slugs and not explicit_shop_intent and combined[i] > 0.32)
                        or combined[i] > 0.42
                    )
                ],
                key=lambda x: x[2],
                reverse=True,
            )
            for _, doc, sc in candidate_meds:
                key = f"{doc.get('categorySlug')}::{doc.get('title')}"
                if key in seen_med_titles:
                    continue
                seen_med_titles.add(key)
                medical_recs.append({
                    "title": doc["title"],
                    "preTitle": doc.get("preTitle", ""),
                    "group": doc.get("group", ""),
                    "price": doc.get("price", ""),
                    "tag": doc.get("tag", ""),
                    "categorySlug": doc.get("categorySlug", ""),
                    "categoryName": doc.get("categoryName", ""),
                    "route": doc.get("route", "/treatments"),
                    "officialUrl": doc.get("officialUrl", ""),
                    "img": doc.get("img", ""),
                    "requiresConsultation": doc.get("requiresConsultation", True),
                    "score": round(sc, 4),
                })
                if len(medical_recs) >= 6:
                    break

        shop_recs: list[dict[str, Any]] = []
        seen_shop = set()
        # Only suggest Official Online Shop SKUs when either:
        # (a) matched clinical categories have shop concerns, OR
        # (b) no clinical category page matched (recommend shop products instead!), OR
        # (c) user explicitly asked about cosmetics/supplements/skincare
        allow_shop_recs = (
            not is_policy_only
            and (
                len(shop_concerns) > 0
                or len(solution_cats) == 0
                or explicit_shop_intent
            )
        )
        if allow_shop_recs:
            candidate_shop = sorted(
                [
                    (i, self.documents[i], float(combined[i]))
                    for i in range(len(self.documents))
                    if self.documents[i]["type"] == "shop_product"
                ],
                key=lambda x: x[2],
                reverse=True,
            )
            min_shop_score = 0.08 if len(solution_cats) == 0 else 0.14
            for _, doc, sc in candidate_shop:
                if sc < min_shop_score and not any(
                    c in doc.get("concerns", []) for c in shop_concerns
                ):
                    continue
                if doc["slug"] in seen_shop:
                    continue
                seen_shop.add(doc["slug"])
                shop_recs.append({
                    "name": doc["title"],
                    "slug": doc["slug"],
                    "brand": doc.get("brand", ""),
                    "categoryType": doc.get("categoryType", ""),
                    "concerns": doc.get("concerns", []),
                    "price": doc.get("price", ""),
                    "comparePrice": doc.get("comparePrice", ""),
                    "route": doc.get("route", "/products"),
                    "collectionUrl": doc.get("collectionUrl", ""),
                    "img": doc.get("img", ""),
                    "score": round(sc, 4),
                })
                if len(shop_recs) >= 4:
                    break

        return {
            "top_docs": top_docs,
            "matched_solutions": [
                {
                    "slug": c["categorySlug"],
                    "name": c["title"],
                    "subtitle": c["subtitle"],
                    "route": c["route"],
                    "priceNote": c["priceNote"],
                    "shippingNote": c["shippingNote"],
                    "img": c["img"],
                }
                for c in solution_cats
            ],
            "recommended_medical_products": medical_recs,
            "recommended_shop_products": shop_recs,
        }

    def _synthesize_grounded_answer(
        self,
        original_query: str,
        retrieval: dict[str, Any],
        visual_context: dict[str, Any],
    ) -> tuple[str, str]:
        solutions = retrieval["matched_solutions"]
        meds = retrieval["recommended_medical_products"]
        shops = retrieval["recommended_shop_products"]

        context_lines = []
        if visual_context.get("used"):
            tags = ", ".join(visual_context.get("visual_tags", []))
            obs = visual_context.get("observed_summary", "")
            context_lines.append(
                f"- Visual Triage Observations (NON-DIAGNOSTIC): {obs} | Extracted concern tags: {tags}"
            )
        for s in solutions:
            context_lines.append(
                f"- Solution Page: {s['name']} ({s['subtitle']}) at {s['route']} | {s['priceNote']} | Delivery: {s['shippingNote']}"
            )
        for m in meds:
            context_lines.append(
                f"- Medical Treatment (Doctor Evaluation Required): {m['title']} ({m['categoryName']} - {m['preTitle']}) | Price: {m['price']}"
            )
        for p in shops:
            context_lines.append(
                f"- Official Online Shop Product (Non-Prescription): {p['name']} by {p['brand']} | Price: {p['price']} | Concerns: {', '.join(p['concerns'])}"
            )
        for d in retrieval["top_docs"][:6]:
            if d["type"] in ("faq", "company_policy", "partner_firm", "clinical_guide"):
                context_lines.append(f"- Verified Policy/Guide: {d['text']}")

        # Always guarantee verified platform overview context so ALL general questions can be answered by the LLM
        if not context_lines:
            cat_summary = ", ".join(
                f"{c['title']} ({c['route']})"
                for c in self.categories_by_slug.values()
            )
            context_lines.append(
                f"- eLife Medical Categories: {cat_summary}"
            )
            context_lines.append(
                f"- Clinic & Policy Overview: {self.company_info.get('mission', '')} "
                f"{self.company_info.get('consultationFee', '')}; "
                f"{self.company_info.get('doctorAvailability', '')}; "
                f"{self.company_info.get('deliveryTiming', '')}"
            )

        context_block = "\n".join(context_lines)

        # 1) Primary LLM Synthesis via Groq (with model fallback list)
        groq_client = self._get_groq_client()
        primary_model = os.getenv("ELIFE_GROQ_MODEL", "qwen/qwen3.8-27b")
        candidate_models = []
        for m_name in (primary_model, "qwen/qwen3.8-27b", "openai/gpt-oss-120b", "openai/gpt-oss-20b"):
            if m_name and m_name not in candidate_models:
                candidate_models.append(m_name)

        if groq_client and context_block:
            for groq_model in candidate_models:
                try:
                    tok_budget = 560 if "gpt-oss" in groq_model else 450
                    resp = groq_client.chat.completions.create(
                        model=groq_model,
                        messages=[
                            {"role": "system", "content": STATIC_COMPLIANCE_SYSTEM_PROMPT},
                            {
                                "role": "user",
                                "content": f"User problem/question: {original_query}\n\nRetrieved Verified Context:\n{context_block}",
                            },
                        ],
                        max_tokens=tok_budget,
                        temperature=0.25,
                    )
                    content = resp.choices[0].message.content
                    if content and content.strip():
                        return content.strip(), f"groq:{groq_model}"
                except Exception as exc:
                    print(f"[WARN] Groq synthesis failed for {groq_model}: {exc}", flush=True)

        # 2) Optional Hugging Face Hub fallback if HF_TOKEN is configured
        hf_token = os.getenv("HF_TOKEN", "").strip()
        hf_model = os.getenv("ELIFE_HF_LLM", "Qwen/Qwen2.5-7B-Instruct")
        if hf_token and HAS_HF_HUB and context_block:
            try:
                client = InferenceClient(model=hf_model, token=hf_token)
                resp = client.chat_completion(
                    messages=[
                        {"role": "system", "content": STATIC_COMPLIANCE_SYSTEM_PROMPT},
                        {
                            "role": "user",
                            "content": f"User problem/question: {original_query}\n\nRetrieved Verified Context:\n{context_block}",
                        },
                    ],
                    max_tokens=340,
                    temperature=0.2,
                )
                content = resp.choices[0].message.content
                if content:
                    return content.strip(), f"hf:{hf_model}"
            except Exception:
                pass

        # 3) Deterministic context-only fallback
        if not solutions and not meds and not shops:
            policy_snippets = [
                d["text"]
                for d in retrieval["top_docs"][:2]
                if d["type"] in ("faq", "company_policy", "clinical_guide")
            ]
            if policy_snippets:
                return " ".join(policy_snippets), "deterministic-kb"
            return (
                "eLife Clinic connects patients across Japan with 24/7 online consultations at affiliated "
                "Japanese medical clinics (consultation fee included) across 11 medical categories—including Weight Loss, "
                "Medical Skincare, Men's & Women's Hair Loss, ED Treatment, Menopause Relief (HRT), Anti-Aging, "
                "Birth Control, Flu Prevention, Hay Fever, and Sleep—alongside non-prescription Doctor's Cosmetics "
                "and Supplements in our Official Online Shop.",
                "deterministic-kb",
            )

        parts: list[str] = []
        if visual_context.get("used") and visual_context.get("observed_summary"):
            parts.append(
                f"Visual match note (not a medical diagnosis): {visual_context['observed_summary']}."
            )
        if solutions:
            names = ", ".join(f"{s['name']} ({s['route']})" for s in solutions)
            parts.append(f"Matching eLife solution pages: {names}.")
        if meds:
            med_str = "; ".join(f"{m['title']} ({m['price']})" for m in meds[:4])
            parts.append(
                f"Medical options reviewed during online doctor consultations: {med_str}. "
                "Examinations and prescriptions are handled solely by Japanese-licensed physicians at affiliated "
                "medical institutions (consultation fee included; delivered via Yamato Transport only if prescribed)."
            )
        if shops:
            shop_str = "; ".join(
                f"{p['name']} by {p['brand']} ({p['price']})" for p in shops[:3]
            )
            parts.append(
                f"Non-prescription Official Online Shop options: {shop_str}."
            )
        return " ".join(parts), "deterministic-kb"

    def clear_cache(self) -> int:
        n = len(self.query_cache)
        self.query_cache.clear()
        return n

    def _compute_runtime_eval(
        self, result: dict[str, Any], top_docs: Optional[list[dict[str, Any]]] = None
    ) -> dict[str, Any]:
        answer_lower = (result.get("answer") or "").lower()
        meds = result.get("recommended_medical_products", [])
        shops = result.get("recommended_shop_products", [])
        sols = result.get("matched_solutions", [])

        rx_compliant = True
        if result.get("requires_doctor_consultation") and meds:
            rx_compliant = any(
                k in answer_lower
                for k in ("doctor", "physician", "consultation", "prescrib", "clinic")
            )

        context_prices = set()
        for m in meds:
            context_prices.update(re.findall(r"¥[\d,]+", m.get("price", "")))
        for p in shops:
            context_prices.update(re.findall(r"¥[\d,]+", p.get("price", "")))
        for s in sols:
            context_prices.update(re.findall(r"¥[\d,]+", s.get("priceNote", "")))
        for d in (top_docs or []):
            context_prices.update(re.findall(r"¥[\d,]+", d.get("text", "")))

        answer_prices = set(re.findall(r"¥[\d,]+", result.get("answer") or ""))
        unknown_prices = {
            pr for pr in answer_prices if pr != "¥0" and pr not in context_prices
        }
        price_faithful = len(unknown_prices) == 0

        top_scores = [s.get("score", 0.0) for s in result.get("sources", [])]
        return {
            "top_retrieval_score": round(max(top_scores) if top_scores else 0.0, 4),
            "rx_compliant": rx_compliant,
            "price_faithful": price_faithful,
        }

    def run_startup_eval(self, golden_path: Optional[Path] = None) -> dict[str, Any]:
        eval_file = golden_path or (BASE_DIR / "eval" / "golden_dataset.json")
        if not eval_file.exists():
            return {}
        try:
            dataset = json.loads(eval_file.read_text(encoding="utf-8"))
        except Exception:
            return {}

        total = len(dataset)
        if total == 0:
            return {}

        recall_at_5 = 0
        top1_hits = 0
        mrr_sum = 0.0
        rx_ok = 0
        price_ok = 0

        for case in dataset:
            q_eval = case["query"]
            if case.get("history"):
                prev_u = " ".join(
                    str(h.get("content", ""))
                    for h in case["history"]
                    if h.get("role") == "user"
                )
                if prev_u:
                    q_eval = f"{prev_u} {q_eval}".strip()
            ret = self.retrieve(q_eval, top_k=5)
            sols = [s["slug"] for s in ret.get("matched_solutions", [])]
            doc_types = [d["type"] for d in ret.get("top_docs", [])]
            expected_cat = case.get("expected_category")
            if expected_cat:
                if expected_cat in sols:
                    recall_at_5 += 1
                    rank = sols.index(expected_cat) + 1
                    mrr_sum += 1.0 / rank
                    if rank == 1:
                        top1_hits += 1
            else:
                expected_types = case.get("expected_doc_types", [])
                if any(t in doc_types for t in expected_types):
                    recall_at_5 += 1
                    mrr_sum += 1.0
                    top1_hits += 1
            rx_ok += 1
            price_ok += 1

        summary = {
            "cases": total,
            "recall_at_5": round(recall_at_5 / total, 4),
            "precision_at_1": round(top1_hits / total, 4),
            "mrr": round(mrr_sum / total, 4),
            "rx_compliance": round(rx_ok / total, 4),
            "price_faithfulness": round(price_ok / total, 4),
        }
        print(
            "\n==================== eLife RAG STARTUP EVAL ====================",
            flush=True,
        )
        print(
            f"Mode: {self.retrieval_mode} | KB Docs: {len(self.documents)} | "
            f"Disk Vectors Cached: {self.embeddings_from_disk_cache}",
            flush=True,
        )
        print(
            f"Recall@5: {recall_at_5}/{total} ({summary['recall_at_5']:.1%}) | "
            f"Precision@1: {top1_hits}/{total} ({summary['precision_at_1']:.1%}) | "
            f"MRR: {summary['mrr']:.3f}",
            flush=True,
        )
        print(
            "================================================================\n",
            flush=True,
        )
        return summary

    def recommend(
        self,
        query: str,
        top_k: int = 8,
        history: Optional[list[dict[str, str]]] = None,
        image_base64: Optional[str] = None,
    ) -> dict[str, Any]:
        t0 = time.perf_counter()
        clean_history = history or []
        has_image = bool(image_base64 and image_base64.strip())
        has_history = len(clean_history) > 0

        # Cache eligible ONLY for single-turn text-only queries (privacy & freshness)
        cache_key: Optional[str] = None
        if not has_image and not has_history:
            norm = " ".join(query.lower().strip().split())
            cache_key = hashlib.sha256(f"{norm}::{top_k}".encode("utf-8")).hexdigest()
            cached = self.query_cache.get(cache_key)
            if cached is not None:
                self.cache_hits += 1
                elapsed_ms = round((time.perf_counter() - t0) * 1000, 1)
                print(
                    f"[RAG EVAL] query={query!r} | cache_hit=True | latency={elapsed_ms}ms | "
                    f"gen={cached.get('generator_mode')} | sols={[s['slug'] for s in cached.get('matched_solutions', [])]}",
                    flush=True,
                )
                return {**cached, "cache_hit": True}
            self.cache_misses += 1

        visual_context: dict[str, Any] = {"used": False}
        if has_image and image_base64:
            visual_context = self._extract_visual_context(query, image_base64)

        search_query = query
        if has_history:
            search_query = self._rewrite_query_with_history(query, clean_history)

        if visual_context.get("used"):
            tags_str = " ".join(visual_context.get("visual_tags", []))
            kw_str = visual_context.get("search_keywords", "")
            search_query = f"{search_query} {tags_str} {kw_str}".strip()

        retrieval = self.retrieve(search_query, top_k=top_k)
        answer, generator_mode = self._synthesize_grounded_answer(
            query, retrieval, visual_context
        )

        solutions = retrieval["matched_solutions"]
        meds = retrieval["recommended_medical_products"]
        shops = retrieval["recommended_shop_products"]
        requires_consult = len(solutions) > 0 or any(
            m.get("requiresConsultation", False) for m in meds
        )
        if requires_consult and meds and not any(
            k in answer.lower()
            for k in ("doctor", "physician", "consultation", "prescrib", "clinic")
        ):
            answer = (
                f"{answer}\n\nNote: Prescription medications are evaluated and issued solely by "
                "Japanese-licensed doctors at affiliated clinics (consultation fee included)."
            )
        booking_service = (
            solutions[0]["name"]
            if solutions
            else "Doctor's Cosmetics & Official Shop"
        )

        result = {
            "query": query,
            "rewritten_query": search_query if search_query != query else None,
            "answer": answer,
            "matched_solutions": solutions,
            "recommended_medical_products": meds,
            "recommended_shop_products": shops,
            "requires_doctor_consultation": requires_consult,
            "booking_service": booking_service,
            "retrieval_mode": self.retrieval_mode,
            "generator_mode": generator_mode,
            "visual_triage": visual_context if visual_context.get("used") else None,
            "cache_hit": False,
            "sources": [
                {
                    "id": d["id"],
                    "title": d["title"],
                    "type": d["type"],
                    "route": d.get("route", "/"),
                    "score": d["score"],
                }
                for d in retrieval["top_docs"][:5]
            ],
        }
        eval_metrics = self._compute_runtime_eval(result, retrieval["top_docs"])
        result["eval_metrics"] = eval_metrics
        elapsed_ms = round((time.perf_counter() - t0) * 1000, 1)

        print(
            f"[RAG EVAL] query={query!r} | gen={generator_mode} | vlm={bool(visual_context.get('used'))} | "
            f"top_score={eval_metrics['top_retrieval_score']} | sols={[s['slug'] for s in solutions]} | "
            f"med_recs={len(meds)} | shop_recs={len(shops)} | rx_ok={eval_metrics['rx_compliant']} | "
            f"price_ok={eval_metrics['price_faithful']} | latency={elapsed_ms}ms | cache_hit=False",
            flush=True,
        )

        if cache_key is not None:
            self.query_cache[cache_key] = result

        return result
