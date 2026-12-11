import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "./Icons";
import PipelineDiagram from "./PipelineDiagram";

export default function ProjectCard({ project, index, onSelect, spanClass }) {
  const shouldReduceMotion = useReducedMotion();
  const isBig = Boolean(project.featured);
  const gridSpan = spanClass || (isBig ? "md:col-span-3" : "md:col-span-2");

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24) }}
      style={{ "--field": project.color }}
      className={`poster-card ${gridSpan} ${isBig ? "is-big min-h-[29rem]" : "min-h-[19rem]"}`}
    >
      {/* Top Meta & Links */}
      <div className="flex items-start justify-between gap-3">
        <span className="font-mono-tech text-xs font-medium uppercase opacity-80">
          {String(index + 1).padStart(2, "0")} &middot; {project.domain}
        </span>

        <div className="flex items-center gap-2 shrink-0">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="w-8 h-8 rounded-full border border-[#0d0d12]/30 grid place-items-center text-[#0d0d12] hover:bg-[#0d0d12] hover:text-white transition-colors"
            >
              <GithubIcon size={15} />
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live deployment`}
              className="w-8 h-8 rounded-full border border-[#0d0d12]/30 grid place-items-center text-[#0d0d12] hover:bg-[#0d0d12] hover:text-white transition-colors"
            >
              <ExternalLink size={15} />
            </a>
          )}
        </div>
      </div>

      {/* Main Clickable Area */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="mt-4 flex flex-1 flex-col text-left cursor-pointer group focus-visible:outline-none"
      >
        <h3 className="group-hover:underline decoration-2 underline-offset-4">
          {project.title}
        </h3>

        <p className="mt-2.5 text-[0.94rem] leading-relaxed text-[#0d0d12]/85 max-w-[54ch] line-clamp-3">
          {project.shortDescription}
        </p>

        {isBig && project.diagram && (
          <div className="my-5 flex-1 flex items-center pointer-events-none">
            <PipelineDiagram
              id={`card-${project.slug}`}
              diagram={project.diagram}
              showCaption={false}
            />
          </div>
        )}

        {!isBig && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="font-mono-tech text-[11px] px-2.5 py-1 rounded-full border border-[#0d0d12]/30 bg-white/30"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-5 flex flex-wrap items-end justify-between gap-4 border-t border-[#0d0d12]/15">
          {project.facts && project.facts.length > 0 && (
            <dl className="flex flex-wrap gap-x-6 gap-y-2 m-0">
              {project.facts.slice(0, isBig ? 3 : 2).map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse">
                  <dt className="text-[11px] font-medium text-[#0d0d12]/75">
                    {fact.label}
                  </dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <span className="font-mono-tech text-xs font-semibold uppercase inline-flex items-center gap-1 ml-auto group-hover:translate-x-1 transition-transform">
            Case study
            <ArrowUpRight size={14} />
          </span>
        </div>
      </button>
    </motion.article>
  );
}
