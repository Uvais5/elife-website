"use client";

import Link from "next/link";
import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";

interface MatchedSolution {
  slug: string;
  name: string;
  subtitle: string;
  route: string;
  priceNote: string;
  shippingNote: string;
  img?: string;
}

interface MedicalRec {
  title: string;
  preTitle: string;
  group: string;
  price: string;
  tag?: string;
  categorySlug: string;
  categoryName: string;
  route: string;
  img?: string;
  requiresConsultation: boolean;
}

interface ShopRec {
  name: string;
  slug: string;
  brand: string;
  categoryType: string;
  concerns: string[];
  price: string;
  comparePrice?: string;
  route: string;
  img?: string;
}

interface RecommendResponse {
  query: string;
  rewritten_query?: string | null;
  answer: string;
  matched_solutions: MatchedSolution[];
  recommended_medical_products: MedicalRec[];
  recommended_shop_products: ShopRec[];
  requires_doctor_consultation: boolean;
  booking_service: string;
  retrieval_mode?: string;
  generator_mode?: string;
  cache_hit?: boolean;
  visual_triage?: {
    used?: boolean;
    visual_tags?: string[];
    observed_summary?: string;
  } | null;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  hasImage?: boolean;
  recommendation?: RecommendResponse;
}

interface ElifeCareAssistantProps {
  onOpenBooking?: (serviceName: string) => void;
}

const STORAGE_KEY = "elife_care_assistant_history_v1";

let msgSequence = 0;
function nextMsgId(prefix: "u" | "a" | "e"): string {
  msgSequence += 1;
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${msgSequence}`;
}

const QUICK_PROMPTS = [
  "Crown hair thinning options",
  "Dark spots & acne scars",
  "GLP-1 medical weight loss",
  "Seasonal hay fever (kafunsho)",
  "Non-prescription anti-aging",
];

function renderInlineFormatted(text: string) {
  // Strip any dangling/unmatched markdown asterisk markers at ends
  const normalized = text.replace(/\*{3,}/g, "**");
  const parts = normalized.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-slate-950">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={idx} className="italic text-slate-700">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <span key={idx}>{part.replace(/\*{1,2}/g, "")}</span>;
  });
}

function FormattedAssistantText({ content }: { content: string }) {
  const lines = content.split(/\r?\n/);
  return (
    <div className="space-y-2 text-[14px] leading-relaxed text-slate-800">
      {lines.map((rawLine, idx) => {
        const leadingSpaces = rawLine.length - rawLine.trimStart().length;
        const line = rawLine.trim();
        if (!line) return <div key={idx} className="h-1" />;

        if (/^#{1,4}\s+/.test(line)) {
          const clean = line.replace(/^#{1,4}\s+/, "");
          return (
            <div
              key={idx}
              className="font-semibold text-slate-950 text-[15px] pt-1.5 border-b border-slate-100 pb-1"
            >
              {renderInlineFormatted(clean)}
            </div>
          );
        }

        if (/^(-|\*|•|\d+\.)\s+/.test(line)) {
          const clean = line.replace(/^(-|\*|•|\d+\.)\s+/, "");
          const isNested = leadingSpaces >= 2;
          return (
            <div
              key={idx}
              className={`flex items-start gap-2.5 ${isNested ? "pl-5 text-[13.5px] text-slate-600" : "pl-1"}`}
            >
              <span
                className={`shrink-0 leading-none ${
                  isNested
                    ? "w-1.5 h-1.5 rounded-full bg-slate-400 mt-[8px]"
                    : "text-blue-600 font-bold mt-[2px]"
                }`}
              >
                {isNested ? "" : "•"}
              </span>
              <span className="flex-1">{renderInlineFormatted(clean)}</span>
            </div>
          );
        }

        return <p key={idx}>{renderInlineFormatted(line)}</p>;
      })}
    </div>
  );
}

function stripExifAndResizeImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1024;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas unavailable"));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        // Re-encoding as fresh JPEG strips camera EXIF/GPS metadata client-side
        resolve(canvas.toDataURL("image/jpeg", 0.84));
      };
      img.onerror = () => reject(new Error("Invalid image file"));
      img.src = String(reader.result || "");
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

export default function ElifeCareAssistant({
  onOpenBooking,
}: ElifeCareAssistantProps) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [pendingImage, setPendingImage] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const historyLoadedRef = useRef(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const messageRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const loadSavedHistoryOnce = () => {
    if (historyLoadedRef.current) return;
    historyLoadedRef.current = true;
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const seenIds = new Set<string>();
          const sanitized: ChatMessage[] = parsed
            .slice(-8)
            .filter((item) => item && typeof item === "object" && typeof item.content === "string")
            .map((item, idx) => {
              const rawId = typeof item.id === "string" && item.id ? item.id : nextMsgId("a");
              const uniqueId = seenIds.has(rawId) ? `${rawId}-r${idx}` : rawId;
              seenIds.add(uniqueId);
              return { ...item, id: uniqueId } as ChatMessage;
            });
          setMessages(sanitized);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  };

  useEffect(() => {
    try {
      if (historyLoadedRef.current || messages.length > 0) {
        // Save text turns & structured cards (never persist raw uploaded photos)
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-8)));
      }
    } catch {
      // Ignore quota errors
    }

    const container = scrollRef.current;
    if (!container) return;

    const latest = messages[messages.length - 1];
    if (latest && latest.role === "assistant" && !loading) {
      // Scroll smoothly to the START of the newly generated answer so user reads from top down
      const targetEl = messageRefs.current[latest.id];
      if (targetEl) {
        const topPos = Math.max(0, targetEl.offsetTop - 16);
        container.scrollTo({ top: topPos, behavior: "smooth" });
        return;
      }
    }

    container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
  }, [messages, open, loading]);

  const triggerBooking = (serviceName: string) => {
    if (onOpenBooking) {
      onOpenBooking(serviceName);
    } else {
      window.dispatchEvent(
        new CustomEvent("elife:open-booking", { detail: serviceName })
      );
    }
  };

  const handleImagePick = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const cleanDataUrl = await stripExifAndResizeImage(file);
      setPendingImage(cleanDataUrl);
    } catch {
      // Ignore malformed image
    } finally {
      e.target.value = "";
    }
  };

  const sendQuery = async (customQuery?: string) => {
    const text = (customQuery ?? input).trim();
    if ((!text && !pendingImage) || loading) return;

    const userMsg: ChatMessage = {
      id: nextMsgId("u"),
      role: "user",
      content: text || "Analyze uploaded photo for suitable eLife options",
      hasImage: Boolean(pendingImage),
    };

    const imagePayload = pendingImage;
    const slidingHistory = messages.slice(-6).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [...prev, userMsg]);
    if (!customQuery) setInput("");
    setPendingImage(null);
    setLoading(true);

    try {
      const resp = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: userMsg.content,
          top_k: 8,
          history: slidingHistory,
          image_base64: imagePayload,
        }),
      });
      const data = (await resp.json()) as RecommendResponse;

      if (!resp.ok || !data.answer) {
        throw new Error("Recommendation failed");
      }

      setMessages((prev) => [
        ...prev,
        {
          id: nextMsgId("a"),
          role: "assistant",
          content: data.answer,
          recommendation: data,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: nextMsgId("e"),
          role: "assistant",
          content:
            "I could not reach the recommendation service right now. You can browse all 11 medical specialties under Treatments or start a free online consultation.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuery();
  };

  const clearConversation = () => {
    setMessages([]);
    setPendingImage(null);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="fixed bottom-5 right-4 sm:right-6 z-50 flex flex-col items-end">
      {open && (
        <div
          role="dialog"
          aria-label="eLife Care AI Assistant"
          data-lenis-prevent
          className={`water-drop-dialog relative mb-3.5 transition-[width,height] duration-300 rounded-[28px] bg-white/95 backdrop-blur-2xl shadow-[0_32px_90px_-16px_rgba(15,23,42,0.34)] border border-slate-200/90 flex flex-col overflow-hidden ${
            expanded
              ? "w-[calc(100vw-1.5rem)] sm:w-[96vw] max-w-[1260px] h-[91vh]"
              : "w-[calc(100vw-1.5rem)] sm:w-[90vw] md:w-[820px] lg:w-[920px] h-[min(860px,87vh)]"
          }`}
        >
          {/* Ambient radial water splash wave on open */}
          <div
            aria-hidden="true"
            className="water-impact-splash pointer-events-none absolute -bottom-16 -right-16 w-72 h-72 rounded-full border-2 border-blue-400/35 bg-radial from-blue-400/15 via-sky-300/10 to-transparent z-30"
          />

          {/* Header */}
          <div className="px-6 sm:px-7 py-4 sm:py-5 bg-gradient-to-r from-[#0F172A] via-[#172554] to-[#1D4ED8] text-white flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-blue-500/25 border border-blue-300/40 flex items-center justify-center text-blue-200">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.5C12 2.5 5.5 10.2 5.5 15a6.5 6.5 0 0013 0c0-4.8-6.5-12.5-6.5-12.5z" />
                  </svg>
                </span>
                <span className="font-semibold text-base sm:text-lg tracking-tight">
                  eLife Care Assistant
                </span>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/15 font-medium">
                  RAG + VLM
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-blue-100/85 mt-1">
                Describe symptoms or upload a photo for tailored eLife medical solutions &amp; shop products
              </p>
            </div>
            <div className="flex items-center gap-2">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={clearConversation}
                  title="Clear conversation memory"
                  className="text-xs px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/95 transition-colors cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                title={expanded ? "Compact size" : "Expand to full workspace"}
                className="hidden sm:inline-flex text-xs px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/95 transition-colors cursor-pointer"
              >
                {expanded ? "Compact" : "Full View"}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-sm cursor-pointer transition-colors"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Messages Body */}
          <div
            ref={scrollRef}
            data-lenis-prevent
            className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 sm:px-7 py-6 space-y-6 bg-slate-50/75"
          >
            {messages.length === 0 && (
              <div className="space-y-5 max-w-3xl">
                <div className="rounded-3xl bg-white border border-slate-200/85 p-5 sm:p-6 text-[14.5px] text-slate-600 leading-relaxed shadow-xs">
                  Ask about <strong>weight loss, hair loss, acne/dark spots, menopause, ED, sleep, hay fever, or Doctor&apos;s Cosmetics</strong>. You can also attach a skin, hair, or skincare product photo for visual matching (non-diagnostic; a licensed Japanese physician conducts all clinical assessments).
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void sendQuery(q)}
                      className="text-[13px] px-4 py-2 rounded-full bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-slate-700 hover:text-blue-700 transition-colors shadow-2xs cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m) => (
              <div
                key={m.id}
                ref={(el) => {
                  messageRefs.current[m.id] = el;
                }}
                className={`flex flex-col ${
                  m.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[92%] sm:max-w-[85%] rounded-3xl px-5 py-3.5 text-[15px] leading-relaxed ${
                    m.role === "user"
                      ? "bg-blue-600 text-white rounded-br-sm shadow-md shadow-blue-600/15"
                      : "bg-white border border-slate-200/90 text-slate-800 shadow-xs rounded-bl-sm"
                  }`}
                >
                  {m.hasImage && (
                    <span className="inline-block text-[10px] font-medium px-2 py-0.5 rounded-full bg-white/20 mb-1 mr-1.5">
                      Photo attached
                    </span>
                  )}
                  {m.role === "assistant" ? (
                    <FormattedAssistantText content={m.content} />
                  ) : (
                    <p className="whitespace-pre-line">{m.content}</p>
                  )}
                </div>

                {/* Structured Recommendation Cards */}
                {m.recommendation && (
                  <div className="w-full mt-2 space-y-2.5">
                    {m.recommendation.visual_triage?.used &&
                      m.recommendation.visual_triage.visual_tags &&
                      m.recommendation.visual_triage.visual_tags.length > 0 && (
                        <div className="rounded-xl bg-amber-50 border border-amber-200/70 px-3 py-2 text-[11px] text-amber-900">
                          <span className="font-semibold">
                            Visual Triage (Non-Diagnostic):
                          </span>{" "}
                          {m.recommendation.visual_triage.visual_tags.join(", ")}
                        </div>
                      )}

                    {/* Solution Pages */}
                    {m.recommendation.matched_solutions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {m.recommendation.matched_solutions.map((sol, idx) => (
                          <Link
                            key={`${sol.slug}-${idx}`}
                            href={sol.route}
                            onClick={() => setOpen(false)}
                            className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 transition-colors"
                          >
                            <span>{sol.name}</span>
                            <span>→</span>
                          </Link>
                        ))}
                      </div>
                    )}

                    {/* Medical Treatment Options */}
                    {m.recommendation.recommended_medical_products.length >
                      0 && (
                      <div className="rounded-2xl bg-white border border-slate-200/90 p-4 space-y-3">
                        <div className="flex items-center justify-between text-[11px] uppercase tracking-wider font-semibold text-slate-500">
                          <span>Medical Options (Doctor Evaluation)</span>
                          <span className="text-blue-600">¥0 Consult</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {m.recommendation.recommended_medical_products
                            .slice(0, 4)
                            .map((item, idx) => (
                              <div
                                key={`${item.categorySlug}-${item.title}-${idx}`}
                                className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-50/75 border border-slate-100 hover:border-blue-200 transition-colors"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  {item.img && (
                                    <img
                                      src={item.img}
                                      alt={item.title}
                                      className="w-12 h-12 rounded-xl object-cover bg-slate-100 shrink-0"
                                    />
                                  )}
                                  <div className="min-w-0">
                                    <div className="text-[13px] font-semibold text-slate-900 truncate">
                                      {item.title}
                                    </div>
                                    <div className="text-xs text-slate-500 truncate">
                                      {item.categoryName} · {item.price}
                                    </div>
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    triggerBooking(item.categoryName)
                                  }
                                  className="shrink-0 text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-900 hover:bg-blue-600 text-white transition-colors cursor-pointer"
                                >
                                  Consult
                                </button>
                              </div>
                            ))}
                        </div>
                      </div>
                    )}

                    {/* Official Online Shop Products */}
                    {m.recommendation.recommended_shop_products.length > 0 && (
                      <div className="rounded-2xl bg-white border border-slate-200/90 p-4 space-y-3">
                        <div className="flex items-center justify-between text-[11px] uppercase tracking-wider font-semibold text-slate-500">
                          <span>Official Shop (Non-Prescription)</span>
                          <span className="text-emerald-600">Direct Order</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {m.recommendation.recommended_shop_products
                            .slice(0, 4)
                            .map((prod, idx) => (
                              <Link
                                key={`${prod.slug}-${idx}`}
                                href={prod.route}
                                onClick={() => setOpen(false)}
                                className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-50/75 border border-slate-100 hover:border-blue-200 transition-colors group"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  {prod.img && (
                                    <img
                                      src={prod.img}
                                      alt={prod.name}
                                      className="w-12 h-12 rounded-xl object-cover bg-slate-100 shrink-0"
                                    />
                                  )}
                                  <div className="min-w-0">
                                    <div className="text-[13px] font-semibold text-slate-900 group-hover:text-blue-600 truncate">
                                      {prod.name}
                                    </div>
                                    <div className="text-xs text-slate-500 truncate">
                                      {prod.brand} · {prod.price}
                                    </div>
                                  </div>
                                </div>
                                <span className="shrink-0 text-xs font-semibold text-blue-600">
                                  View →
                                </span>
                              </Link>
                            ))}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between px-1 text-[10px] text-slate-400">
                      <span>
                        {m.recommendation.generator_mode || "grounded"}
                        {m.recommendation.cache_hit ? " · cached" : ""}
                      </span>
                      {m.recommendation.requires_doctor_consultation && (
                        <button
                          type="button"
                          onClick={() =>
                            triggerBooking(m.recommendation!.booking_service)
                          }
                          className="text-blue-600 hover:underline font-medium cursor-pointer"
                        >
                          Book ¥0 Doctor Consult →
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-slate-500 px-2">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping" />
                <span>Matching your concern with verified eLife options…</span>
              </div>
            )}
          </div>

          {/* Pending Image Chip + Input Form */}
          <form
            onSubmit={handleSubmit}
            className="p-4 sm:px-6 sm:py-4 bg-white border-t border-slate-200/80 space-y-2.5"
          >
            {pendingImage && (
              <div className="flex items-center justify-between bg-blue-50 border border-blue-200 rounded-2xl px-3.5 py-2">
                <div className="flex items-center gap-2.5">
                  <img
                    src={pendingImage}
                    alt="Upload preview"
                    className="w-9 h-9 rounded-lg object-cover"
                  />
                  <span className="text-xs text-blue-900 font-medium">
                    Photo ready (EXIF stripped, visual match only)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setPendingImage(null)}
                  className="text-xs text-blue-700 hover:text-blue-900 px-2 cursor-pointer"
                >
                  ✕
                </button>
              </div>
            )}

            <div className="flex items-center gap-2.5">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImagePick}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Attach skin, hair, or product photo"
                className="w-11 h-11 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about symptoms, treatments, or products…"
                className="flex-1 text-sm bg-slate-100 focus:bg-white border border-transparent focus:border-blue-500 rounded-full px-5 py-3 outline-none text-slate-900 placeholder:text-slate-400 transition-colors"
              />

              <button
                type="submit"
                disabled={loading || (!input.trim() && !pendingImage)}
                className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-300 text-white text-sm font-semibold transition-colors shrink-0 cursor-pointer"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Falling Water Drop -> Splash -> Pop Launcher Stage */}
      <div className="relative flex items-center justify-center">
        {/* Falling Blue Water Droplet (drops down onto the spot on load) */}
        <div
          aria-hidden="true"
          className="water-fall-droplet pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 z-20"
        >
          <svg
            className="w-9 h-12 drop-shadow-[0_10px_18px_rgba(37,99,235,0.45)]"
            viewBox="0 0 36 48"
            fill="none"
          >
            <defs>
              <linearGradient id="elifeDropGrad" x1="18" y1="2" x2="18" y2="46" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#60A5FA" />
                <stop offset="55%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>
            </defs>
            <path
              d="M18 3C18 3 4 21 4 31.5C4 39.5081 10.268 46 18 46C25.732 46 32 39.5081 32 31.5C32 21 18 3 18 3Z"
              fill="url(#elifeDropGrad)"
            />
            <ellipse
              cx="13"
              cy="28"
              rx="2.6"
              ry="5.5"
              transform="rotate(-14 13 28)"
              fill="rgba(255,255,255,0.45)"
            />
          </svg>
        </div>

        {/* Expanding Impact Water Ripples & Micro-Splashes */}
        <span
          aria-hidden="true"
          className="water-splash-ring-1 pointer-events-none absolute w-16 h-16 rounded-full border-2 border-blue-500/65 bg-blue-400/15"
        />
        <span
          aria-hidden="true"
          className="water-splash-ring-2 pointer-events-none absolute w-16 h-16 rounded-full border border-sky-400/60"
        />
        <span
          aria-hidden="true"
          className="water-spray-left pointer-events-none absolute w-2.5 h-2.5 rounded-full bg-blue-500 shadow-sm"
        />
        <span
          aria-hidden="true"
          className="water-spray-right pointer-events-none absolute w-2 h-2 rounded-full bg-sky-400 shadow-sm"
        />
        <span
          aria-hidden="true"
          className="water-spray-up pointer-events-none absolute w-2 h-2 rounded-full bg-blue-400 shadow-sm"
        />

        {/* Floating Liquid Water-Drop Launcher Pill (pops up out of splash) */}
        <button
          type="button"
          onClick={() => {
            loadSavedHistoryOnce();
            setOpen((prev) => !prev);
          }}
          className="water-pill-entrance group relative glass-pill rounded-full pl-5 pr-6 py-3.5 shadow-[0_16px_44px_-8px_rgba(37,99,235,0.35)] border border-blue-200/80 hover:border-blue-400 flex items-center gap-3 text-slate-900 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-[1.06] active:scale-[0.94] cursor-pointer"
        >
          <span className="relative flex items-center justify-center w-6 h-6">
            <span
              aria-hidden="true"
              className="water-ripple-ring absolute inset-0 rounded-full bg-blue-500/35"
            />
            <span
              aria-hidden="true"
              className="water-ripple-ring-delayed absolute inset-0 rounded-full bg-sky-400/30"
            />
            <svg
              className="relative w-4 h-4 text-blue-600 transition-transform duration-300 group-hover:scale-110"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2.5C12 2.5 5.5 10.2 5.5 15a6.5 6.5 0 0013 0c0-4.8-6.5-12.5-6.5-12.5z" />
            </svg>
          </span>
          <span className="text-[13.5px] sm:text-sm font-semibold tracking-tight">
            {open ? "Hide Care AI" : "Ask eLife Care AI"}
          </span>
          <span className="text-blue-600 font-bold text-base leading-none">+</span>
        </button>
      </div>
    </div>
  );
}
