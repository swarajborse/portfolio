import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, GraduationCap } from "lucide-react";

export default function Experience({ experience, education, onSelectExperience }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative z-10 py-[var(--sec)] px-[var(--pad)] bg-[var(--canvas)] rounded-t-[28px]"
    >
      <div className="max-w-7xl mx-auto">
        <header className="sec-head">
          <h2>Experience</h2>
          <p className="text-sm sm:text-base text-[var(--muted)]">
            Backend engineering internship &amp; campus technical leadership.
          </p>
          <a href="#about" className="u-link ml-auto">
            Education &amp; Bio
            <ArrowUpRight size={16} />
          </a>
        </header>

        <ol className="exp-list">
          {experience.map((item, idx) => (
            <motion.li
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <button
                type="button"
                onClick={() => onSelectExperience(item)}
                className="exp-row"
              >
                <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-start">
                  <span className="font-mono-tech text-xs text-[var(--muted)] uppercase">
                    {item.period}
                  </span>
                  <span
                    className="font-mono-tech text-[11px] px-2 py-0.5 rounded-full font-medium"
                    style={{
                      backgroundColor: item.color,
                      color: "#0d0d12",
                    }}
                  >
                    {item.badge}
                  </span>
                </div>

                <div>
                  <h3>{item.company}</h3>
                  <p className="mt-1.5 font-semibold text-[#2d4bff]">
                    {item.role}
                  </p>
                </div>

                <p className="text-[0.98rem] leading-relaxed text-[var(--muted)]">
                  {item.summary}
                </p>

                <span className="font-mono-tech text-xs font-semibold uppercase text-[#2d4bff] inline-flex items-center md:justify-end gap-1">
                  Case study
                  <ArrowUpRight size={15} />
                </span>
              </button>
            </motion.li>
          ))}
        </ol>

        {/* Dedicated Concise Education Strip (AGENTS.md Section 6) */}
        <div
          id="education"
          className="mt-12 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#2d4bff] text-white grid place-items-center shrink-0">
              <GraduationCap size={22} />
            </div>
            <div>
              <p className="font-mono-tech text-xs uppercase text-[var(--muted)]">
                Education &middot; {education.year}
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl uppercase">
                {education.college}
              </h3>
              <p className="mt-1 text-sm sm:text-base text-[var(--muted)]">
                {education.degree}
              </p>
            </div>
          </div>

          <div className="flex items-baseline gap-3 md:text-right border-t md:border-t-0 pt-4 md:pt-0 border-[var(--line)]">
            <span className="font-mono-tech text-xs uppercase text-[var(--muted)]">
              CGPA
            </span>
            <span className="font-display text-4xl sm:text-5xl leading-none text-[#c6ff2e] bg-[#0d0d12] px-4 py-2 rounded-xl">
              {education.cgpa}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
