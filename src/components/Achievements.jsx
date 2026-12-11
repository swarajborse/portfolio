import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Trophy, GitPullRequest } from "lucide-react";

export default function Achievements({ achievements }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      className="py-[var(--sec)] px-[var(--pad)] border-t border-[var(--line)]"
    >
      <div className="max-w-7xl mx-auto">
        <header className="sec-head">
          <h2>Achievements &amp; Profiles</h2>
          <p className="text-sm sm:text-base text-[var(--muted)]">
            Competitive programming milestones, hackathons, and open-source contributions.
          </p>
        </header>

        {/* Competitive Programming Metric Cards */}
        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          {achievements.codingProfiles.map((profile, idx) => {
            const CardTag = profile.url ? motion.a : motion.div;
            const linkProps = profile.url
              ? {
                  href: profile.url,
                  target: "_blank",
                  rel: "noopener noreferrer",
                }
              : {};

            return (
              <CardTag
                key={profile.id}
                {...linkProps}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                style={{ "--accent": profile.accent }}
                className="group rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 flex flex-col justify-between transition-colors hover:border-[var(--accent)]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs uppercase text-[var(--muted)]">
                    {profile.platform}
                  </span>
                  {profile.url && (
                    <ArrowUpRight
                      size={16}
                      className="text-[var(--muted)] group-hover:text-[var(--fg)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  )}
                </div>

                <div className="my-5">
                  <p
                    className="font-display text-5xl sm:text-6xl leading-none"
                    style={{ color: profile.accent }}
                  >
                    {profile.headline}
                  </p>
                  <p className="mt-2 font-semibold text-base">
                    {profile.headlineLabel}
                  </p>
                </div>

                <p className="font-mono-tech text-xs text-[var(--muted)] border-t border-[var(--line)] pt-3">
                  {profile.subMetric}
                </p>
              </CardTag>
            );
          })}
        </div>

        {/* Recognitions & Open Source Editorial List (.ab-oss style) */}
        <ul className="border-t-2 border-[var(--line-strong)] divide-y divide-[var(--line)]">
          {achievements.recognitions.map((item, idx) => {
            const Icon = idx === 0 ? GitPullRequest : Trophy;
            return (
              <motion.li
                key={item.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="py-6 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_auto] gap-3 md:gap-8 items-baseline"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-8 h-8 rounded-lg grid place-items-center shrink-0 text-[#0d0d12]"
                    style={{ backgroundColor: item.accent }}
                  >
                    <Icon size={16} />
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl uppercase leading-none">
                    {item.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                  {item.description}
                </p>

                <span className="font-mono-tech text-xs px-3 py-1 rounded-full border border-[var(--line)] w-fit">
                  {item.tag}
                </span>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
