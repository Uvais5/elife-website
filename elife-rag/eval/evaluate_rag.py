import json
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from rag_engine import ElifeRagEngine  # noqa: E402


GOLDEN_PATH = Path(__file__).resolve().parent / "golden_dataset.json"


def check_compliance_and_faithfulness(res: dict) -> dict[str, bool]:
    answer_lower = (res.get("answer") or "").lower()
    requires_consult = res.get("requires_doctor_consultation", False)

    # Verify Rx compliance notice when medical treatments are returned
    rx_compliant = True
    if requires_consult and res.get("recommended_medical_products"):
        rx_compliant = any(
            phrase in answer_lower
            for phrase in ("doctor", "physician", "consultation", "prescrib", "clinic")
        )

    # Verify every Yen price mentioned in answer appears in retrieved docs/products
    context_prices = set()
    for m in res.get("recommended_medical_products", []):
        context_prices.update(re.findall(r"¥[\d,]+", m.get("price", "")))
    for p in res.get("recommended_shop_products", []):
        context_prices.update(re.findall(r"¥[\d,]+", p.get("price", "")))
    for s in res.get("matched_solutions", []):
        context_prices.update(re.findall(r"¥[\d,]+", s.get("priceNote", "")))

    answer_prices = set(re.findall(r"¥[\d,]+", res.get("answer") or ""))
    # Allow ¥0 (consultation fee included) as globally verified fact
    unknown_prices = {
        pr for pr in answer_prices if pr != "¥0" and pr not in context_prices
    }
    price_faithful = len(unknown_prices) == 0

    return {
        "rx_compliant": rx_compliant,
        "price_faithful": price_faithful,
    }


def main() -> None:
    os.environ.setdefault("ELIFE_DISABLE_DENSE", "0")
    engine = ElifeRagEngine()
    dataset = json.loads(GOLDEN_PATH.read_text(encoding="utf-8"))

    total = len(dataset)
    recall_at_5 = 0
    top1_hits = 0
    mrr_sum = 0.0
    compliant_count = 0
    faithful_count = 0
    keyword_hits = 0

    print(f"Running eLife RAG Evaluation ({total} cases) | Mode: {engine.retrieval_mode}")
    print("-" * 72)

    for case in dataset:
        res = engine.recommend(
            query=case["query"],
            top_k=5,
            history=case.get("history"),
        )
        expected_cat = case.get("expected_category")
        solutions = [s["slug"] for s in res.get("matched_solutions", [])]
        top_doc_types = [s["type"] for s in res.get("sources", [])]

        if expected_cat:
            if expected_cat in solutions:
                recall_at_5 += 1
                rank = solutions.index(expected_cat) + 1
                mrr_sum += 1.0 / rank
                if rank == 1:
                    top1_hits += 1
        else:
            expected_types = case.get("expected_doc_types", [])
            if any(t in top_doc_types for t in expected_types):
                recall_at_5 += 1
                mrr_sum += 1.0
                top1_hits += 1

        # Keyword coverage across answer + products + solutions
        combined_blob = json.dumps(res, ensure_ascii=False).lower()
        kws = case.get("expected_keywords", [])
        if kws and any(k.lower() in combined_blob for k in kws):
            keyword_hits += 1

        checks = check_compliance_and_faithfulness(res)
        if checks["rx_compliant"]:
            compliant_count += 1
        if checks["price_faithful"]:
            faithful_count += 1

        status = "PASS" if (not expected_cat or expected_cat in solutions) and checks["rx_compliant"] else "WARN"
        print(
            f"[{status}] {case['id']:10s} | top_solutions={solutions[:2]} | "
            f"gen={res['generator_mode']} | rx_ok={checks['rx_compliant']} | price_ok={checks['price_faithful']}"
        )

    print("-" * 72)
    print(f"Recall@5 (Category/Policy): {recall_at_5}/{total} ({recall_at_5 / total:.1%})")
    print(f"Precision@1:                {top1_hits}/{total} ({top1_hits / total:.1%})")
    print(f"MRR:                        {mrr_sum / total:.3f}")
    print(f"Keyword Coverage:           {keyword_hits}/{total} ({keyword_hits / total:.1%})")
    print(f"Rx Compliance Pass:         {compliant_count}/{total} ({compliant_count / total:.1%})")
    print(f"Price Faithfulness Pass:    {faithful_count}/{total} ({faithful_count / total:.1%})")


if __name__ == "__main__":
    main()
