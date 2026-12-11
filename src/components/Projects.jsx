import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import ProjectCard from "./ProjectCard";

const filterTabs = [
  { id: "all", label: "All" },
  { id: "distributed", label: "Distributed Systems" },
  { id: "backend", label: "Backend" },
  { id: "fullstack", label: "Full Stack" },
];

export default function Projects({ projects, onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const featuredProjects = projects.filter((p) => p.featured);
  const secondaryProjects = projects.filter((p) => !p.featured);
  const filteredProjects = projects.filter(
    (p) => activeFilter === "all" || p.category === activeFilter
  );

  const getSecondarySpan = (idx) => {
    const rem = secondaryProjects.length % 3;
    if (rem === 2 && idx >= secondaryProjects.length - 2) {
      return "md:col-span-3";
    }
    if (rem === 1 && idx === secondaryProjects.length - 1) {
      return "md:col-span-6";
    }
    return "md:col-span-2";
  };

  return (
    <section
      id="projects"
      className="py-[var(--sec)] px-[var(--pad)] border-t border-[var(--line)]"
    >
      <div className="max-w-7xl mx-auto">
        <header className="sec-head">
          <h2>Selected Work</h2>
          <p className="text-sm sm:text-base text-[var(--muted)] max-w-md">
            Production-oriented distributed systems, event-driven pipelines, and full-stack builds.
          </p>
          <span className="font-mono-tech text-xs uppercase text-[var(--muted)] ml-auto">
            {projects.length} Builds &middot; Click any card for case study
          </span>
        </header>

        {/* Signature Vivid Bento Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          {featuredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={onSelectProject}
            />
          ))}
          {secondaryProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={featuredProjects.length + idx}
              onSelect={onSelectProject}
              spanClass={getSecondarySpan(idx)}
            />
          ))}
        </div>

        {/* Filterable Engineering Index Table (siddhvasudev.com .pj-bar + .pj-index style) */}
        <div className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
            <h3 className="font-display text-3xl sm:text-4xl uppercase">
              Project Index
            </h3>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {filterTabs.map((tab) => {
                const count = projects.filter(
                  (p) => tab.id === "all" || p.category === tab.id
                ).length;
                const selected = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`inline-flex items-baseline gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors cursor-pointer ${
                      selected
                        ? "bg-[var(--fg)] text-[var(--canvas)] border-[var(--fg)]"
                        : "border-[var(--line-strong)] text-[var(--fg)] hover:bg-[var(--surface)]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className="font-mono-tech text-[11px] opacity-65">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="pj-row pj-row--head font-mono-tech text-xs uppercase">
              <span>No.</span>
              <span>Project</span>
              <span>Domain</span>
              <span>Built With</span>
              <span className="text-right">Details</span>
            </div>

            {filteredProjects.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                style={{ "--field": project.color }}
                className="pj-row"
              >
                <span className="font-mono-tech text-xs text-[var(--muted)]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-semibold text-[var(--fg)] truncate pr-2">
                  {project.title}
                </span>
                <span className="font-mono-tech text-xs text-[var(--muted)] truncate">
                  {project.domain}
                </span>
                <span className="font-mono-tech text-xs text-[var(--muted)] truncate">
                  {project.techStack.slice(0, 3).join(", ")}
                </span>
                <span className="font-mono-tech text-xs font-semibold text-[#2d4bff] inline-flex items-center justify-end gap-1">
                  Case study
                  <ArrowUpRight size={14} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
