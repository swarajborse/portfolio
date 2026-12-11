import { useState } from "react";
import { Mail, Download, Copy, Check, Phone, FileText, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from "./Icons";

export default function Contact({ personal }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#0d0d12] text-white pt-[var(--sec)] pb-12 px-[var(--pad)] border-t border-white/15"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-end">
        <div>
          <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl uppercase leading-[0.86] max-w-[12ch]">
            Have something to build?
          </h2>
          <p className="mt-5 text-white/70 max-w-md text-base">
            Looking for software engineering internships, backend roles, and distributed systems challenges.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${personal.email}`} className="btn-pill btn-pill--blue">
              <Mail size={17} />
              <span>Email me</span>
            </a>

            <a
              href={personal.resumeUrl}
              download
              className="btn-pill border-white/80 text-white hover:bg-white hover:text-[#0d0d12]"
            >
              <Download size={17} />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-pill border-white/25 text-white/85 hover:border-white hover:text-white"
            >
              {copied ? <Check size={16} className="text-[#c6ff2e]" /> : <Copy size={16} />}
              <span>{copied ? "Copied email" : "Copy email"}</span>
            </button>
          </div>
        </div>

        <dl className="border-t border-white/25 m-0">
          <div className="border-b border-white/25 grid grid-cols-[6.5rem_1fr] sm:grid-cols-[7.5rem_1fr] items-baseline gap-4 py-4">
            <dt className="font-mono-tech text-xs uppercase text-white/60">Status</dt>
            <dd className="m-0 text-sm sm:text-base">
              <i className="h-dot" aria-hidden="true" />
              {personal.availability}
            </dd>
          </div>

          <div className="border-b border-white/25 grid grid-cols-[6.5rem_1fr] sm:grid-cols-[7.5rem_1fr] items-baseline gap-4 py-4">
            <dt className="font-mono-tech text-xs uppercase text-white/60">Based in</dt>
            <dd className="m-0 text-sm sm:text-base">
              {personal.location} &middot; {personal.timezoneLabel}
            </dd>
          </div>

          <div className="border-b border-white/25 grid grid-cols-[6.5rem_1fr] sm:grid-cols-[7.5rem_1fr] items-baseline gap-4 py-4">
            <dt className="font-mono-tech text-xs uppercase text-white/60">Email</dt>
            <dd className="m-0 text-sm sm:text-base break-all">
              <a
                href={`mailto:${personal.email}`}
                className="hover:text-[#c6ff2e] transition-colors underline decoration-white/30 underline-offset-4"
              >
                {personal.email}
              </a>
            </dd>
          </div>

          <div className="border-b border-white/25 grid grid-cols-[6.5rem_1fr] sm:grid-cols-[7.5rem_1fr] items-baseline gap-4 py-4">
            <dt className="font-mono-tech text-xs uppercase text-white/60">Phone</dt>
            <dd className="m-0 text-sm sm:text-base">
              <a
                href={personal.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-[#c6ff2e] transition-colors"
              >
                <Phone size={14} />
                <span>{personal.phone}</span>
              </a>
            </dd>
          </div>

          <div className="border-b border-white/25 grid grid-cols-[6.5rem_1fr] sm:grid-cols-[7.5rem_1fr] items-baseline gap-4 py-4">
            <dt className="font-mono-tech text-xs uppercase text-white/60">Elsewhere</dt>
            <dd className="m-0 flex flex-wrap gap-x-5 gap-y-2 text-sm sm:text-base">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#c6ff2e] transition-colors"
              >
                <GithubIcon size={15} />
                <span>GitHub</span>
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#c6ff2e] transition-colors"
              >
                <LinkedinIcon size={15} />
                <span>LinkedIn</span>
              </a>
              <a
                href={personal.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#c6ff2e] transition-colors"
              >
                <LeetcodeIcon size={15} />
                <span>LeetCode</span>
              </a>
              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#c6ff2e] transition-colors"
              >
                <FileText size={15} />
                <span>Resume</span>
                <ArrowUpRight size={13} />
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
