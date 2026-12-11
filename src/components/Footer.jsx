import { ArrowUp } from "lucide-react";

const hoverColors = [
  "#2d4bff",
  "#c6ff2e",
  "#ff5a1f",
  "#2bb8ff",
  "#ffc400",
  "#7c5cff",
];

export default function Footer({ personal }) {
  const letters = personal.name.toUpperCase().split("");

  return (
    <footer className="bg-[#0d0d12] text-white px-[var(--pad)] pt-4 pb-0 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
        <p className="font-mono-tech text-xs text-white/60">
          &copy; {new Date().getFullYear()} {personal.name} &middot; Built with React, Tailwind &amp; Framer Motion
        </p>

        <a
          href="#hero"
          className="font-mono-tech text-xs uppercase text-white/75 hover:text-[#c6ff2e] inline-flex items-center gap-1.5 transition-colors"
        >
          <span>Back to top</span>
          <ArrowUp size={14} />
        </a>
      </div>

      {/* Signature Outlined Wordmark with Per-Letter Color Hover */}
      <p className="foot-mark max-w-7xl mx-auto" aria-hidden="true">
        {letters.map((char, idx) => (
          <span
            key={idx}
            style={{ "--c": hoverColors[idx % hoverColors.length] }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </p>
    </footer>
  );
}
