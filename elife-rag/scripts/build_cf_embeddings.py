import json
import os
import sys
from pathlib import Path
from typing import Optional

import numpy as np
import requests
from dotenv import load_dotenv

RAG_DIR = Path(__file__).resolve().parent.parent
ROOT_DIR = RAG_DIR.parent
DATA_DIR = RAG_DIR / "data"
KB_PATH = DATA_DIR / "knowledge_base.json"
CF_NPY_PATH = DATA_DIR / "cf_embeddings.npy"
CF_META_PATH = DATA_DIR / "cf_embeddings_meta.json"
NEXT_EMBED_PATH = ROOT_DIR / "src" / "data" / "elifeEmbeddings.json"

load_dotenv(RAG_DIR / ".env")
load_dotenv(ROOT_DIR / ".env")


def resolve_cf_credentials() -> tuple[str, str, str]:
    token = (
        os.getenv("CLOUDFLARE_API_TOKEN")
        or os.getenv("Worker_api_token")
        or ""
    ).strip()
    account_id = os.getenv("CLOUDFLARE_ACCOUNT_ID", "").strip()
    model = os.getenv("ELIFE_CF_EMBED_MODEL", "@cf/baai/bge-m3").strip()

    if not token:
        raise RuntimeError(
            "CLOUDFLARE_API_TOKEN is missing in elife-rag/.env or root .env"
        )

    if not account_id:
        resp = requests.get(
            "https://api.cloudflare.com/client/v4/accounts",
            headers={"Authorization": f"Bearer {token}"},
            timeout=10,
        )
        if resp.ok:
            payload = resp.json()
            accounts = payload.get("result") or []
            if accounts and isinstance(accounts, list):
                account_id = str(accounts[0].get("id", "")).strip()
                if account_id:
                    print(f"[INFO] Auto-detected Cloudflare Account ID: {account_id}")

    if not account_id:
        raise RuntimeError(
            "CLOUDFLARE_ACCOUNT_ID is missing and could not be auto-detected from your token. "
            "Copy your Account ID from Cloudflare Dashboard -> Workers & Pages and add CLOUDFLARE_ACCOUNT_ID=<id> to elife-rag/.env."
        )

    return account_id, token, model


def fetch_cf_batch(
    account_id: str, token: str, model: str, texts: list[str]
) -> np.ndarray:
    url = f"https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/run/{model}"
    resp = requests.post(
        url,
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
        },
        json={"text": texts},
        timeout=30,
    )
    if not resp.ok:
        raise RuntimeError(
            f"Cloudflare API error {resp.status_code}: {resp.text[:400]}"
        )
    data = resp.json()
    raw_vectors: Optional[list] = (data.get("result") or {}).get("data")
    if not raw_vectors or len(raw_vectors) != len(texts):
        raise RuntimeError(
            f"Unexpected Cloudflare response shape: got {len(raw_vectors or [])} vectors for {len(texts)} inputs"
        )
    arr = np.asarray(raw_vectors, dtype=np.float32)
    norms = np.linalg.norm(arr, axis=1, keepdims=True)
    norms = np.where(norms == 0, 1.0, norms)
    return arr / norms


def main() -> None:
    if not KB_PATH.exists():
        raise FileNotFoundError(f"Knowledge base not found at {KB_PATH}")

    kb = json.loads(KB_PATH.read_text(encoding="utf-8"))
    docs = kb.get("documents", [])
    texts = [d["text"] for d in docs]
    account_id, token, model = resolve_cf_credentials()

    print(
        f"Re-embedding {len(texts)} documents via Cloudflare Workers AI ({model})..."
    )
    batch_size = 25
    chunks: list[np.ndarray] = []
    for start in range(0, len(texts), batch_size):
        batch = texts[start : start + batch_size]
        vecs = fetch_cf_batch(account_id, token, model, batch)
        chunks.append(vecs)
        print(
            f"  Embedded batch {start + 1}-{min(start + batch_size, len(texts))} / {len(texts)} | shape={vecs.shape}"
        )

    matrix = np.vstack(chunks).astype(np.float32)
    dim = int(matrix.shape[1]) if matrix.ndim == 2 else 0
    kb_gen = kb.get("generatedAt", "")

    DATA_DIR.mkdir(parents=True, exist_ok=True)
    np.save(CF_NPY_PATH, matrix)
    meta = {
        "provider": "cloudflare-workers-ai",
        "model": model,
        "dim": dim,
        "count": len(texts),
        "generatedAt": kb_gen,
    }
    CF_META_PATH.write_text(json.dumps(meta, indent=2), encoding="utf-8")

    # Save compact Next.js/Vercel JSON artifact (6-decimal rounding cuts file size ~40%)
    rounded_vectors = [
        [round(float(v), 6) for v in row] for row in matrix.tolist()
    ]
    next_payload = {
        **meta,
        "docs": [
            {
                "id": d.get("id", ""),
                "type": d.get("type", ""),
                "categorySlug": d.get("categorySlug", ""),
                "slug": d.get("slug", ""),
                "title": d.get("title", ""),
                "route": d.get("route", "/"),
            }
            for d in docs
        ],
        "vectors": rounded_vectors,
    }
    NEXT_EMBED_PATH.parent.mkdir(parents=True, exist_ok=True)
    NEXT_EMBED_PATH.write_text(
        json.dumps(next_payload, separators=(",", ":")), encoding="utf-8"
    )

    npy_kb = round(CF_NPY_PATH.stat().st_size / 1024, 1)
    json_kb = round(NEXT_EMBED_PATH.stat().st_size / 1024, 1)
    print(f"Done! Saved:")
    print(f"  - {CF_NPY_PATH} ({npy_kb} KB, shape={matrix.shape})")
    print(f"  - {CF_META_PATH}")
    print(f"  - {NEXT_EMBED_PATH} ({json_kb} KB)")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"[ERROR] {exc}", file=sys.stderr)
        sys.exit(1)
