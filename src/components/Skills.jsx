import { motion, useReducedMotion } from "framer-motion";

export default function Skills({ skills }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="py-[var(--sec)] px-[var(--pad)] border-t border-[var(--line)]"
    >
      <div className="max-w-7xl mx-auto">
        <header className="sec-head">
          <h2>Technical Skills</h2>
          <p className="text-sm sm:text-base text-[var(--muted)]">
            Core languages, backend frameworks, databases, cloud observability, and system design.
          </p>
        </header>

        <div className="border-t-2 border-[var(--line-strong)]">
          {skills.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
              className="grid md:grid-cols-[15rem_1fr] gap-4 md:gap-8 py-6 border-b border-[var(--line)] items-baseline"
            >
              <div className="flex items-baseline justify-between md:justify-start gap-3">
                <h3 className="font-display text-2xl sm:text-3xl uppercase">
                  {group.category}
                </h3>
                <span className="font-mono-tech text-xs text-[var(--muted)]">
                  ({String(group.items.length).padStart(2, "0")})
                </span>
              </div>

              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="font-mono-tech text-xs sm:text-[0.8rem] px-3.5 py-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--fg)] hover:border-[#2d4bff] hover:bg-[#2d4bff] hover:text-white transition-colors duration-200"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
