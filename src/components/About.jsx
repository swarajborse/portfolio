import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Terminal } from "lucide-react";

export default function About({ personal }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="py-[var(--sec)] px-[var(--pad)] border-t border-[var(--line)] bg-[var(--surface)]"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-start">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-mono-tech text-xs uppercase text-[#2d4bff] font-semibold mb-3">
            About &amp; Engineering Philosophy
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase leading-[0.9]">
            Built for concurrency, fault tolerance &amp; real benchmarks.
          </h2>

          <div className="mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-[var(--muted)] max-w-[60ch]">
            <p className="text-[var(--fg)]/90">{personal.summary}</p>
            <p>{personal.interests}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-6 pt-6 border-t border-[var(--line)]">
            <div className="flex items-center gap-2.5 text-sm">
              <MapPin size={17} className="text-[#2d4bff]" />
              <span>{personal.location}</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm">
              <Terminal size={17} className="text-[#2d4bff]" />
              <span>
                {personal.education.shortDegree} &middot; {personal.education.college}
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="rounded-2xl border border-[var(--line)] bg-[var(--canvas)] p-6 sm:p-8"
        >
          <p className="font-mono-tech text-xs uppercase text-[var(--muted)] mb-5">
            Current Engineering Focus
          </p>

          <ul className="divide-y divide-[var(--line)]">
            {personal.focusAreas.map((area, idx) => (
              <li
                key={area}
                className="py-3.5 first:pt-0 last:pb-0 flex items-baseline gap-4"
              >
                <span className="font-mono-tech text-xs text-[#2d4bff] font-semibold shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-sm sm:text-[0.96rem] font-medium">
                  {area}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
