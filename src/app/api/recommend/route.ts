import { NextResponse } from "next/server";
import {
  companyInfo,
  elifeSpecialties,
  faqItems,
  shopProductCatalog,
} from "@/data/elifeData";
import cfEmbedData from "@/data/elifeEmbeddings.json";

interface EmbeddedDocRef {
  id: string;
  type: string;
  categorySlug: string;
  slug: string;
  title: string;
  route: string;
}

interface CfEmbedPayload {
  model: string;
  dim: number;
  count: number;
  docs: EmbeddedDocRef[];
  vectors: number[][];
}

const PRECOMPUTED_CF_EMBED = cfEmbedData as CfEmbedPayload;

const CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const responseCache = new Map<string, { expiresAt: number; payload: unknown }>();

interface HistoryTurn {
  role: "user" | "assistant";
  content: string;
}

interface RecommendRequestBody {
  query?: string;
  top_k?: number;
  history?: HistoryTurn[];
  image_base64?: string | null;
}

const PROBLEM_KEYWORDS: Record<
  string,
  { keywords: string[]; shopConcerns: string[] }
> = {
  "weight-loss": {
    keywords: [
      "weight",
      "lose weight",
      "obesity",
      "diet",
      "fat",
      "belly",
      "glp-1",
      "mounjaro",
      "rybelsus",
      "saxenda",
      "kampo",
      "forxiga",
      "tirzepatide",
      "semaglutide",
    ],
    shopConcerns: ["Diet"],
  },
  "medical-skincare": {
    keywords: [
      "acne",
      "pimple",
      "dark spot",
      "spots",
      "melasma",
      "hyperpigmentation",
      "scar",
      "scars",
      "pore",
      "redness",
      "sensitive skin",
      "dry skin",
      "tretinoin",
      "isotretinoin",
      "skincare",
      "brightening",
      "skin",
    ],
    shopConcerns: [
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
    keywords: [
      "men hair",
      "male hair",
      "hair loss",
      "bald",
      "receding",
      "hairline",
      "crown",
      "aga",
      "finasteride",
      "dutasteride",
      "minoxidil",
      "thinning",
      "hair fall",
    ],
    shopConcerns: [],
  },
  "womens-hair-loss": {
    keywords: [
      "women hair",
      "female hair",
      "faga",
      "pantogar",
      "postpartum",
      "woman hair",
    ],
    shopConcerns: ["Anti-aging"],
  },
  "ed-treatment": {
    keywords: [
      "ed",
      "erectile",
      "viagra",
      "cialis",
      "levitra",
      "sildenafil",
      "tadalafil",
      "premature ejaculation",
      "testosterone",
      "trt",
      "prep",
    ],
    shopConcerns: [],
  },
  "hormone-replacement-therapy": {
    keywords: [
      "menopause",
      "perimenopause",
      "hrt",
      "hormone",
      "hot flash",
      "estrogen",
      "night sweats",
    ],
    shopConcerns: ["Anti-aging", "Fine lines / dry skin"],
  },
  "anti-aging": {
    keywords: [
      "anti aging",
      "anti-aging",
      "wrinkle",
      "longevity",
      "placenta",
      "nmn",
      "metformin",
      "fatigue",
      "supplements",
      "collagen",
      "vitamin",
      "sunscreen",
    ],
    shopConcerns: ["Anti-aging", "Firmness / glow", "Fine lines / dry skin"],
  },
  "birth-control": {
    keywords: [
      "birth control",
      "contraception",
      "contraceptive",
      "oral contraceptive",
      "ella",
      "emergency contraception",
      "period",
      "menstrual",
    ],
    shopConcerns: [],
  },
  "flu-prevention": {
    keywords: ["flu", "influenza", "tamiflu", "xofluza", "oseltamivir", "48 hour"],
    shopConcerns: [],
  },
  "hay-fever": {
    keywords: [
      "hay fever",
      "hayfever",
      "kafunsho",
      "pollen",
      "allergy",
      "cedar",
      "sneezing",
      "bilanoa",
      "xyzal",
    ],
    shopConcerns: [],
  },
  sleep: {
    keywords: ["sleep", "insomnia", "dayvigo", "vorzzz", "waking up", "restless"],
    shopConcerns: [],
  },
};

function containsWholeKeyword(textLower: string, kw: string): boolean {
  const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escaped}\\b`, "i").test(textLower);
}

function scoreTextOverlap(queryLower: string, corpusLower: string): number {
  const tokens = queryLower
    .split(/[^a-z0-9\u3040-\u30ff\u4e00-\u9faf]+/)
    .filter((t) => t.length >= 2);
  if (tokens.length === 0) return 0;
  let score = 0;
  for (const t of tokens) {
    if (corpusLower.includes(t)) score += 1;
  }
  return score / tokens.length;
}

async function encodeCloudflareQuery(query: string): Promise<number[] | null> {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const apiToken = (
    process.env.CLOUDFLARE_API_TOKEN ||
    process.env.Worker_api_token ||
    ""
  ).trim();
  const model = process.env.ELIFE_CF_EMBED_MODEL?.trim() || "@cf/baai/bge-m3";

  if (
    !accountId ||
    !apiToken ||
    !PRECOMPUTED_CF_EMBED?.vectors?.length ||
    PRECOMPUTED_CF_EMBED.dim <= 0
  ) {
    return null;
  }

  try {
    const resp = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${model}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: [query] }),
        signal: AbortSignal.timeout(3500),
      }
    );
    if (!resp.ok) return null;
    const data = await resp.json();
    const vec = data?.result?.data?.[0] as number[] | undefined;
    if (!Array.isArray(vec) || vec.length !== PRECOMPUTED_CF_EMBED.dim) {
      return null;
    }
    let normSq = 0;
    for (let i = 0; i < vec.length; i++) normSq += vec[i] * vec[i];
    const norm = Math.sqrt(normSq) || 1;
    return vec.map((v) => v / norm);
  } catch {
    return null;
  }
}

function computeCfDenseScores(queryVec: number[]): {
  categoryScores: Map<string, number>;
  shopScores: Map<string, number>;
  treatmentScores: Map<string, number>;
} {
  const categoryScores = new Map<string, number>();
  const shopScores = new Map<string, number>();
  const treatmentScores = new Map<string, number>();

  const { docs, vectors } = PRECOMPUTED_CF_EMBED;
  for (let i = 0; i < vectors.length && i < docs.length; i++) {
    const vec = vectors[i];
    let dot = 0;
    for (let j = 0; j < queryVec.length && j < vec.length; j++) {
      dot += queryVec[j] * vec[j];
    }
    const sim = Math.max(0, Math.min(1, dot));
    const doc = docs[i];
    if (doc.type === "medical_category" && doc.categorySlug) {
      categoryScores.set(
        doc.categorySlug,
        Math.max(categoryScores.get(doc.categorySlug) || 0, sim)
      );
    } else if (doc.type === "medical_treatment" && doc.categorySlug) {
      const k = `${doc.categorySlug}::${doc.title}`;
      treatmentScores.set(k, Math.max(treatmentScores.get(k) || 0, sim));
      categoryScores.set(
        doc.categorySlug,
        Math.max(categoryScores.get(doc.categorySlug) || 0, sim * 0.92)
      );
    } else if (doc.type === "shop_product" && doc.slug) {
      shopScores.set(doc.slug, Math.max(shopScores.get(doc.slug) || 0, sim));
    }
  }

  return { categoryScores, shopScores, treatmentScores };
}

async function runDirectGroqVlm(
  query: string,
  imageBase64: string,
  groqKey: string
): Promise<{
  used: boolean;
  visual_tags: string[];
  observed_summary: string;
  search_keywords: string;
} | null> {
  const vlmModel = process.env.ELIFE_GROQ_VLM_MODEL || "qwen/qwen3.8-27b";
  const cleanUrl = imageBase64.startsWith("data:")
    ? imageBase64
    : `data:image/jpeg;base64,${imageBase64}`;

  try {
    const resp = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${groqKey}`,
      },
      body: JSON.stringify({
        model: vlmModel,
        temperature: 0.1,
        max_tokens: 220,
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: `You are a visual attribute extractor for eLife Clinic (Japan). DO NOT diagnose any disease. Extract neutral visual concern tags/keywords matching eLife services (weight-loss, medical-skincare, mens-hair-loss, womens-hair-loss, anti-aging, Doctor's Cosmetics). Return STRICT JSON: {"visual_tags":["..."],"observed_summary":"1 short sentence","search_keywords":"keywords"}. User note: ${query}`,
              },
              { type: "image_url", image_url: { url: cleanUrl } },
            ],
          },
        ],
      }),
      signal: AbortSignal.timeout(12000),
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    const content = String(data?.choices?.[0]?.message?.content || "");
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;
    const parsed = JSON.parse(jsonMatch[0]);
    return {
      used: true,
      visual_tags: Array.isArray(parsed.visual_tags)
        ? parsed.visual_tags.slice(0, 5)
        : [],
      observed_summary: String(parsed.observed_summary || ""),
      search_keywords: String(parsed.search_keywords || ""),
    };
  } catch {
    return null;
  }
}

async function runLocalGroundedFallback(body: RecommendRequestBody) {
  const rawQuery = (body.query || "").trim();
  const groqKey = process.env.GROQ_API_KEY?.trim() || "";
  const recentUserHist = (body.history || [])
    .slice(-4)
    .filter((h) => h.role === "user")
    .map((h) => h.content)
    .join(" ");
  let effectiveQuery =
    rawQuery.split(/\s+/).length <= 8 && recentUserHist
      ? `${recentUserHist} ${rawQuery}`.trim()
      : rawQuery;

  let visualTriage: {
    used: boolean;
    visual_tags?: string[];
    observed_summary?: string;
    note?: string;
  } | null = null;

  if (body.image_base64 && groqKey) {
    const vlm = await runDirectGroqVlm(rawQuery, body.image_base64, groqKey);
    if (vlm) {
      visualTriage = vlm;
      effectiveQuery = `${effectiveQuery} ${vlm.visual_tags.join(" ")} ${vlm.search_keywords}`.trim();
    }
  }
  if (body.image_base64 && !visualTriage) {
    visualTriage = {
      used: false,
      note: "Configure GROQ_API_KEY in Vercel/server .env to enable VLM photo triage.",
    };
  }

  const cfQueryVec = await encodeCloudflareQuery(effectiveQuery);
  const cfScores = cfQueryVec ? computeCfDenseScores(cfQueryVec) : null;
  const qLower = effectiveQuery.toLowerCase();

  const matchedSlugsMap = new Map<string, number>();
  const matchedConcerns = new Set<string>();

  for (const [slug, cfg] of Object.entries(PROBLEM_KEYWORDS)) {
    const hits = cfg.keywords.filter((kw) =>
      containsWholeKeyword(qLower, kw)
    ).length;
    if (hits > 0) {
      matchedSlugsMap.set(slug, hits);
      cfg.shopConcerns.forEach((c) => matchedConcerns.add(c));
    }
  }

  const hasHairIntent = ["hair", "thinning", "balding", "hairline", "pantogar", "aga", "faga"].some(
    (w) => containsWholeKeyword(qLower, w)
  );
  const hasFemale = ["female", "women", "woman", "postpartum", "pregnancy", "faga"].some(
    (w) => containsWholeKeyword(qLower, w)
  );
  const hasMale = ["male", "men", "man", "aga"].some((w) =>
    containsWholeKeyword(qLower, w)
  );
  if (hasHairIntent) {
    if (hasFemale && !hasMale) {
      matchedSlugsMap.set("womens-hair-loss", (matchedSlugsMap.get("womens-hair-loss") || 0) + 4);
      matchedSlugsMap.delete("mens-hair-loss");
    } else if (!hasFemale && !matchedSlugsMap.has("mens-hair-loss")) {
      matchedSlugsMap.set("mens-hair-loss", 2);
    }
  }

  const matchedSlugs = Array.from(matchedSlugsMap.entries())
    .map(([slug, hits]) => ({ slug, hits }))
    .sort((a, b) => b.hits - a.hits);

  const rankedCategories = elifeSpecialties
    .map((spec) => {
      const slugMatch = matchedSlugs.find((m) => m.slug === spec.slug);
      const textScore = scoreTextOverlap(
        qLower,
        `${spec.name} ${spec.subtitle} ${spec.desc} ${spec.suitability} ${spec.treatments
          .map((t) => `${t.title} ${t.group} ${t.preTitle}`)
          .join(" ")}`.toLowerCase()
      );
      const denseBoost = (cfScores?.categoryScores.get(spec.slug) || 0) * 0.45;
      return {
        spec,
        score: (slugMatch ? 0.5 + slugMatch.hits * 0.15 : 0) + textScore + denseBoost,
      };
    })
    .filter((x) => x.score > 0.14)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const matchedSolutions = rankedCategories.map(({ spec }) => ({
    slug: spec.slug,
    name: spec.name,
    subtitle: spec.subtitle,
    route: `/treatments/${spec.slug}`,
    priceNote: spec.priceNote,
    shippingNote: spec.shippingNote,
    img: spec.img,
  }));

  const targetSlugs = new Set(matchedSolutions.map((s) => s.slug));
  const explicitShopOnly =
    qLower.includes("without prescription") ||
    qLower.includes("non-prescription") ||
    qLower.includes("non prescription");

  const medicalProducts = explicitShopOnly
    ? []
    : elifeSpecialties
        .filter((s) => targetSlugs.size === 0 || targetSlugs.has(s.slug))
        .flatMap((s) =>
          s.treatments.map((t) => ({
            title: t.title,
            preTitle: t.preTitle,
            group: t.group,
            price: t.price,
            tag: t.tag || "",
            categorySlug: s.slug,
            categoryName: s.name,
            route: `/treatments/${s.slug}`,
            officialUrl: t.url,
            img: t.img,
            requiresConsultation: !t.url.includes("shop.elife.clinic"),
            score:
              scoreTextOverlap(
                qLower,
                `${t.title} ${t.group} ${t.preTitle} ${s.name}`.toLowerCase()
              ) +
              (targetSlugs.has(s.slug) ? 0.45 : 0) +
              (cfScores?.treatmentScores.get(`${s.slug}::${t.title}`) || 0) * 0.4,
          }))
        )
        .filter((item) => item.score > 0.18)
        .sort((a, b) => b.score - a.score)
        .slice(0, 6);

  const SHOP_INTENT_KEYWORDS = [
    "shop",
    "cosmetic",
    "cosmetics",
    "cream",
    "serum",
    "toner",
    "lotion",
    "cleanser",
    "peel",
    "mask",
    "lip",
    "sunscreen",
    "uv",
    "supplement",
    "supplements",
    "vitamin",
    "placenta",
    "obagi",
    "zo",
    "lekarka",
    "christina",
    "heliocare",
    "plus restore",
    "wrinkle",
    "dry skin",
    "pore",
    "redness",
    "brightening",
    "pigment",
    "skincare",
  ];
  const explicitShopIntent = SHOP_INTENT_KEYWORDS.some((kw) =>
    containsWholeKeyword(qLower, kw)
  );
  const allowShopRecs =
    matchedConcerns.size > 0 ||
    matchedSolutions.length === 0 ||
    explicitShopIntent;

  const shopProducts = allowShopRecs
    ? shopProductCatalog
        .map((p) => {
          const concernBoost = p.concerns.some((c) => matchedConcerns.has(c))
            ? 0.35
            : 0;
          const overlap = scoreTextOverlap(
            qLower,
            `${p.name} ${p.brand} ${p.categoryType} ${p.concerns.join(" ")} ${p.headline} ${p.description}`.toLowerCase()
          );
          const denseShop = (cfScores?.shopScores.get(p.slug) || 0) * 0.4;
          return {
            name: p.name,
            slug: p.slug,
            brand: p.brand,
            categoryType: p.categoryType,
            concerns: p.concerns,
            price: p.price,
            comparePrice: p.comparePrice || "",
            route: `/products/${p.slug}`,
            collectionUrl: p.collectionUrl,
            img: p.img,
            score: Number((concernBoost + overlap + denseShop).toFixed(4)),
          };
        })
        .filter((p) =>
          matchedSolutions.length === 0 ? p.score >= 0.14 : p.score >= 0.25
        )
        .sort((a, b) => b.score - a.score)
        .slice(0, 4)
    : [];

  let answer = "";
  let generatorMode = "nextjs-grounded-fallback";

  // Optional Groq direct call from Next.js server if configured & RAG microservice is offline
  const groqModel = process.env.ELIFE_GROQ_MODEL || "qwen/qwen3.8-27b";
  if (groqKey) {
    try {
      const ctxLines = [
        ...(visualTriage?.used
          ? [
              `- Visual Triage (NON-DIAGNOSTIC): ${visualTriage.observed_summary || ""} | Tags: ${(visualTriage.visual_tags || []).join(", ")}`,
            ]
          : []),
        ...matchedSolutions.map(
          (s) => `- Solution: ${s.name} (${s.route}) | ${s.priceNote}`
        ),
        ...medicalProducts.map(
          (m) => `- Medical Treatment: ${m.title} (${m.categoryName}) | ${m.price}`
        ),
        ...shopProducts.map(
          (p) => `- Official Shop Product: ${p.name} by ${p.brand} | ${p.price}`
        ),
        `- Consultation & Shipping: ${companyInfo.consultationFee}; ${companyInfo.deliveryTiming}`,
        ...faqItems.slice(0, 3).map((f) => `- FAQ: ${f.question} ${f.answer}`),
      ].join("\n");

      const groqResp = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${groqKey}`,
          },
          body: JSON.stringify({
            model: groqModel,
            temperature: 0.25,
            max_tokens: 460,
            messages: [
              {
                role: "system",
                content:
                  "You are the eLife Clinic Care Assistant for Japan. Use ONLY the verified context. Format cleanly with short paragraphs and bullet points. If no medical solution page matches, highlight Official Shop products. Clarify that prescriptions require online consultation with a Japanese-licensed physician at an affiliated clinic (consultation fee included), whereas Official Shop products are non-prescription.",
              },
              {
                role: "user",
                content: `Question: ${rawQuery}\n\nVerified Context:\n${ctxLines}`,
              },
            ],
          }),
          signal: AbortSignal.timeout(9500),
        }
      );
      if (groqResp.ok) {
        const data = await groqResp.json();
        const text = data?.choices?.[0]?.message?.content?.trim();
        if (text) {
          answer = text;
          generatorMode = `groq-direct:${groqModel}`;
        }
      }
    } catch {
      // Fall through to deterministic grounded answer
    }
  }

  if (!answer) {
    if (matchedSolutions.length || medicalProducts.length || shopProducts.length) {
      const parts: string[] = [];
      if (matchedSolutions.length) {
        parts.push(
          `Relevant eLife solution pages: ${matchedSolutions
            .map((s) => `${s.name} (${s.route})`)
            .join(", ")}.`
        );
      }
      if (medicalProducts.length) {
        parts.push(
          `Medical treatments evaluated during online consultations include: ${medicalProducts
            .slice(0, 4)
            .map((m) => `${m.title} (${m.price})`)
            .join("; ")}. Examinations and prescriptions are handled by licensed Japanese doctors at affiliated clinics (${companyInfo.consultationFee}; ${companyInfo.deliveryTiming}).`
        );
      }
      if (shopProducts.length) {
        parts.push(
          `Non-prescription Official Online Shop skincare & wellness items: ${shopProducts
            .slice(0, 3)
            .map((p) => `${p.name} by ${p.brand} (${p.price})`)
            .join("; ")}.`
        );
      }
      answer = parts.join(" ");
    } else {
      const matchedFaq = faqItems.find(
        (f) => scoreTextOverlap(qLower, `${f.question} ${f.answer}`.toLowerCase()) > 0.25
      );
      answer = matchedFaq
        ? `${matchedFaq.question} — ${matchedFaq.answer}`
        : `eLife Clinic connects patients across Japan with 24/7 online consultations at affiliated Japanese medical institutions (${companyInfo.consultationFee}) across 11 medical specialties, alongside non-prescription Doctor's Cosmetics and Supplements on the Official Online Shop.`;
    }
  }

  return {
    query: rawQuery,
    rewritten_query: effectiveQuery !== rawQuery ? effectiveQuery : null,
    answer,
    matched_solutions: matchedSolutions,
    recommended_medical_products: medicalProducts,
    recommended_shop_products: shopProducts,
    requires_doctor_consultation:
      matchedSolutions.length > 0 || medicalProducts.length > 0,
    booking_service:
      matchedSolutions[0]?.name || "Free Online Consultation",
    retrieval_mode: cfScores
      ? `nextjs-hybrid-cf(${PRECOMPUTED_CF_EMBED.model})`
      : "nextjs-local-grounded",
    generator_mode: generatorMode,
    visual_triage: visualTriage,
    cache_hit: false,
    sources: matchedSolutions.map((s) => ({
      id: `local-${s.slug}`,
      title: s.name,
      type: "medical_category",
      route: s.route,
      score: 1.0,
    })),
  };
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as RecommendRequestBody;
    const query = (body.query || "").trim();
    if (!query && !body.image_base64) {
      return NextResponse.json(
        { error: "Please describe your concern or upload an image." },
        { status: 400 }
      );
    }

    const effectiveQuery =
      query || "Analyze this photo and recommend suitable eLife options";
    const hasHistory = Array.isArray(body.history) && body.history.length > 0;
    const cacheKey =
      !body.image_base64 && !hasHistory
        ? `${effectiveQuery.toLowerCase()}::${body.top_k || 8}`
        : null;

    if (cacheKey) {
      const hit = responseCache.get(cacheKey);
      if (hit && hit.expiresAt > Date.now()) {
        return NextResponse.json({
          ...(hit.payload as Record<string, unknown>),
          cache_hit: true,
        });
      }
    }

    const ragBaseUrl = process.env.ELIFE_RAG_API_URL?.trim().replace(/\/+$/, "");

    if (ragBaseUrl) {
      try {
        const timeoutMs = body.image_base64 ? 20000 : 10000;
        const upstream = await fetch(`${ragBaseUrl}/api/recommend`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            query: effectiveQuery,
            top_k: body.top_k || 8,
            history: (body.history || []).slice(-6),
            image_base64: body.image_base64 || null,
          }),
          signal: AbortSignal.timeout(timeoutMs),
        });

        if (upstream.ok) {
          const data = await upstream.json();
          if (cacheKey) {
            responseCache.set(cacheKey, {
              expiresAt: Date.now() + CACHE_TTL_MS,
              payload: data,
            });
          }
          return NextResponse.json(data);
        }
      } catch {
        // Fall through smoothly to Next.js local grounded fallback
      }
    }

    const fallback = await runLocalGroundedFallback({
      ...body,
      query: effectiveQuery,
    });
    if (cacheKey) {
      responseCache.set(cacheKey, {
        expiresAt: Date.now() + CACHE_TTL_MS,
        payload: fallback,
      });
    }
    return NextResponse.json(fallback);
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to process care recommendation request", detail: String(err) },
      { status: 500 }
    );
  }
}
