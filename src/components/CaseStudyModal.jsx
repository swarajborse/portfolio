import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Copy,
  Check,
  ArrowRight,
} from "lucide-react";
import { GithubIcon } from "./Icons";
import PipelineDiagram from "./PipelineDiagram";

export default function CaseStudyModal({
  item,
  items,
  onClose,
  onSelectItem,
}) {
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!item) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose]);

  const currentIdx = item ? items.findIndex((x) => x.id === item.id) : -1;
  const nextItem =
    currentIdx !== -1 && items.length > 1
      ? items[(currentIdx + 1) % items.length]
      : null;
  const prevItem =
    currentIdx !== -1 && items.length > 1
      ? items[(currentIdx - 1 + items.length) % items.length]
      : null;

  const handleCopySummary = async () => {
    if (!item) return;
    const summaryText = `${item.title || `${item.company} — ${item.role}`}\n${item.summary || item.description}`;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-[70]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0d0d12]/70 backdrop-blur-sm"
          />

          {/* Slide-Up Sheet */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { y: "100%" }}
            animate={shouldReduceMotion ? { opacity: 1 } : { y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { y: "100%" }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 bottom-0 top-[2vh] sm:inset-x-[2vw] bg-[var(--canvas)] text-[var(--fg)] rounded-t-[24px] flex flex-col overflow-hidden shadow-2xl border border-[var(--line)]"
          >
            {/* Top Utility Bar */}
            <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-3 border-b border-[var(--line)] bg-[var(--canvas)]">
              <span className="font-mono-tech text-xs text-[var(--muted)] truncate">
                {String(currentIdx + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")} &middot;{" "}
                {item.domain || item.badge}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="hidden sm:inline-flex items-center gap-1.5 h-10 px-4 rounded-full border border-[var(--line-strong)] text-xs font-semibold hover:bg-[var(--fg)] hover:text-[var(--canvas)] transition-colors cursor-pointer"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? "Copied" : "Copy summary"}
                </button>

                {prevItem && (
                  <button
                    type="button"
                    onClick={() => onSelectItem(prevItem)}
                    aria-label="Previous case study"
                    className="w-10 h-10 rounded-full border border-[var(--line-strong)] grid place-items-center hover:bg-[var(--fg)] hover:text-[var(--canvas)] transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={18} />
                  </button>
                )}

                {nextItem && (
                  <button
                    type="button"
                    onClick={() => onSelectItem(nextItem)}
                    aria-label="Next case study"
                    className="w-10 h-10 rounded-full border border-[var(--line-strong)] grid place-items-center hover:bg-[var(--fg)] hover:text-[var(--canvas)] transition-colors cursor-pointer"
                  >
                    <ChevronRight size={18} />
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="w-10 h-10 rounded-full border border-[var(--line-strong)] grid place-items-center hover:bg-[var(--fg)] hover:text-[var(--canvas)] transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Scrollable Case Study Content */}
            <div className="flex-1 overflow-y-auto overscroll-contain">
              {/* Colored Case Hero */}
              <header
                style={{ "--field": item.color }}
                className="bg-[var(--field)] text-[#0d0d12] px-[var(--pad)] py-10 sm:py-12"
              >
                <p className="font-mono-tech text-xs uppercase opacity-75">
                  {item.domain || item.badge} &middot; {item.status || item.period}
                </p>

                <h2 id="case-study-title" className="case-title mt-4">
                  {item.title || item.company}
                </h2>

                {item.role && (
                  <p className="font-mono-tech mt-3 text-sm font-semibold">
                    {item.role}
                  </p>
                )}

                <p className="mt-4 text-lg sm:text-xl leading-snug max-w-[46ch]">
                  {item.description || item.summary}
                </p>

                {(item.github || item.live) && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {item.github && (
                      <a
                        href={item.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-pill btn-pill--ink"
                      >
                        <GithubIcon size={17} />
                        <span>View Source</span>
                      </a>
                    )}
                    {item.live && (
                      <a
                        href={item.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-pill border-[#0d0d12] text-[#0d0d12] hover:bg-[#0d0d12] hover:text-white"
                      >
                        <ExternalLink size={17} />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                )}

                {item.facts && item.facts.length > 0 && (
                  <dl className="case-facts">
                    {item.facts.map((fact) => (
                      <div key={fact.label}>
                        <dt className="text-xs sm:text-sm font-medium opacity-80">
                          {fact.label}
                        </dt>
                        <dd>{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </header>

              {/* Hairline Editorial Body */}
              <div className="px-[var(--pad)]">
                {item.diagram && (
                  <section className="py-10 border-b border-[var(--line)]">
                    <h3 className="font-display text-2xl uppercase mb-5">
                      System Architecture
                    </h3>
                    <div
                      style={{ "--field": item.color }}
                      className="rounded-2xl bg-[var(--field)] text-[#0d0d12] p-5 sm:p-8 overflow-x-auto"
                    >
                      <div className="min-w-[600px]">
                        <PipelineDiagram
                          id={`modal-${item.id}`}
                          diagram={item.diagram}
                          showCaption
                        />
                      </div>
                    </div>
                  </section>
                )}

                {item.caseStudy && (
                  <>
                    <section className="py-9 border-b border-[var(--line)] grid md:grid-cols-[0.32fr_1fr] gap-4 md:gap-8">
                      <h3 className="font-display text-2xl uppercase">
                        Problem &amp; Context
                      </h3>
                      <p className="text-base sm:text-lg leading-relaxed max-w-[65ch] text-[var(--fg)]/90">
                        {item.caseStudy.problem}
                      </p>
                    </section>

                    <section className="py-9 border-b border-[var(--line)] grid md:grid-cols-[0.32fr_1fr] gap-4 md:gap-8">
                      <h3 className="font-display text-2xl uppercase">
                        Architecture
                      </h3>
                      <div className="space-y-4 max-w-[65ch] text-base leading-relaxed text-[var(--muted)]">
                        <p>{item.caseStudy.architecture}</p>
                        <p>{item.caseStudy.implementation}</p>
                      </div>
                    </section>

                    <section className="py-9 border-b border-[var(--line)] grid md:grid-cols-[0.32fr_1fr] gap-4 md:gap-8">
                      <h3 className="font-display text-2xl uppercase">
                        Benchmarks &amp; Impact
                      </h3>
                      <p className="text-base sm:text-lg leading-relaxed max-w-[65ch] text-[var(--fg)]/90">
                        {item.caseStudy.performance}
                      </p>
                    </section>
                  </>
                )}

                {item.highlights && item.highlights.length > 0 && (
                  <section className="py-9 border-b border-[var(--line)] grid md:grid-cols-[0.32fr_1fr] gap-4 md:gap-8">
                    <h3 className="font-display text-2xl uppercase">
                      Key Highlights
                    </h3>
                    <ul className="space-y-3 list-disc pl-5 max-w-[65ch] text-[var(--muted)]">
                      {item.highlights.map((bullet, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {item.caseStudy?.challenges &&
                  item.caseStudy.challenges.length > 0 && (
                    <section className="py-9 border-b border-[var(--line)] grid md:grid-cols-[0.32fr_1fr] gap-4 md:gap-8">
                      <h3 className="font-display text-2xl uppercase">
                        Engineering Challenges
                      </h3>
                      <ul className="space-y-2.5 list-disc pl-5 max-w-[65ch] text-[var(--muted)]">
                        {item.caseStudy.challenges.map((challenge, idx) => (
                          <li key={idx} className="leading-relaxed">
                            {challenge}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                {item.techStack && item.techStack.length > 0 && (
                  <section className="py-9 grid md:grid-cols-[0.32fr_1fr] gap-4 md:gap-8">
                    <h3 className="font-display text-2xl uppercase">Stack</h3>
                    <ul className="flex flex-wrap gap-2">
                      {item.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="font-mono-tech text-xs px-3.5 py-1.5 rounded-full border border-[var(--line-strong)]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>

              {/* Next Case Study Footer Strip */}
              {nextItem && (
                <button
                  type="button"
                  onClick={() => onSelectItem(nextItem)}
                  style={{ "--field": nextItem.color }}
                  className="mt-8 w-full bg-[var(--field)] text-[#0d0d12] px-[var(--pad)] py-10 text-left flex flex-col gap-2 cursor-pointer group"
                >
                  <span className="font-mono-tech text-xs uppercase opacity-75">
                    Next &middot; Keep exploring
                  </span>
                  <strong className="font-display text-3xl sm:text-5xl uppercase leading-none inline-flex items-center gap-3 group-hover:translate-x-2 transition-transform">
                    {nextItem.title || nextItem.company}
                    <ArrowRight size={28} />
                  </strong>
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
