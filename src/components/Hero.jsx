import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Download, Mail, Phone, FileText, ArrowRight } from "lucide-react";
import { BrandMark, GithubIcon, LinkedinIcon, LeetcodeIcon } from "./Icons";

export default function Hero({ personal }) {
  const heroRef = useRef(null);
  const [popOpen, setPopOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const heroRadius = useTransform(scrollYProgress, [0, 1], [0, 32]);

  const socialItems = [
    {
      label: "GitHub",
      handle: "swarajborse",
      href: personal.github,
      icon: GithubIcon,
      color: "#c6ff2e",
      external: true,
    },
    {
      label: "LinkedIn",
      handle: "swaraj-borse",
      href: personal.linkedin,
      icon: LinkedinIcon,
      color: "#2bb8ff",
      external: true,
    },
    {
      label: "LeetCode",
      handle: "swaraj_43",
      href: personal.leetcode,
      icon: LeetcodeIcon,
      color: "#ff5a1f",
      external: true,
    },
    {
      label: "Email",
      handle: personal.email,
      href: `mailto:${personal.email}`,
      icon: Mail,
      color: "#ffc400",
      external: false,
    },
    {
      label: "Resume",
      handle: "one page PDF",
      href: personal.resumeUrl,
      icon: FileText,
      color: "#7c5cff",
      external: true,
    },
  ];

  const firstChars = personal.firstName.toUpperCase().split("");
  const lastChars = personal.lastName.toUpperCase().split("");

  return (
    <motion.section
      id="hero"
      ref={heroRef}
      style={
        shouldReduceMotion
          ? undefined
          : {
              scale: heroScale,
              borderBottomLeftRadius: heroRadius,
              borderBottomRightRadius: heroRadius,
            }
      }
      className="h-hero origin-bottom"
    >
      {/* Top-Left Identity & Interactive Availability Popover */}
      <div className="font-mono-tech h-meta">
        <BrandMark size={40} className="shrink-0" />
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-medium">
            {personal.name} &middot; {personal.headline}
          </span>
          <span
            className={`h-pop ${popOpen ? "is-open" : ""}`}
            onKeyDown={(e) => {
              if (e.key === "Escape") setPopOpen(false);
            }}
          >
            <button
              type="button"
              className="h-pop-btn"
              aria-expanded={popOpen}
              aria-controls="hero-contact-card"
              onClick={() => setPopOpen((prev) => !prev)}
            >
              <i className="h-dot" aria-hidden="true" />
              {personal.availability}
            </button>

            <div
              id="hero-contact-card"
              role="region"
              aria-label="Quick contact channels"
              className="h-card"
            >
              <p className="font-display text-2xl leading-none text-[#0d0d12]">
                Let&apos;s talk
              </p>
              <p className="mt-1 mb-3 text-xs text-[#5b5d66]">
                {personal.availabilityDetail}
              </p>
              <div className="flex flex-col">
                <a
                  href={`mailto:${personal.email}`}
                  className="flex items-center gap-2 border-t border-[#0d0d12]/12 py-2 text-xs text-[#0d0d12] hover:text-[#2d4bff] transition-colors"
                >
                  <Mail size={14} className="shrink-0" />
                  <span className="font-semibold">Email</span>
                  <span className="ml-auto font-mono-tech text-[11px] text-[#5b5d66] truncate">
                    {personal.email}
                  </span>
                </a>
                <a
                  href={personal.phoneHref}
                  className="flex items-center gap-2 border-t border-[#0d0d12]/12 py-2 text-xs text-[#0d0d12] hover:text-[#2d4bff] transition-colors"
                >
                  <Phone size={14} className="shrink-0" />
                  <span className="font-semibold">Phone</span>
                  <span className="ml-auto font-mono-tech text-[11px] text-[#5b5d66]">
                    {personal.phone}
                  </span>
                </a>
                {socialItems.slice(0, 3).map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 border-t border-[#0d0d12]/12 py-2 text-xs text-[#0d0d12] hover:text-[#2d4bff] transition-colors"
                    >
                      <Icon size={14} className="shrink-0" />
                      <span className="font-semibold">{item.label}</span>
                      <span className="ml-auto font-mono-tech text-[11px] text-[#5b5d66]">
                        {item.handle}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </span>
        </div>
      </div>

      {/* Bottom-Left Giant Stacked Display Name */}
      <h1 className="h-stack" aria-label={personal.name}>
        <span className="h-line" aria-hidden="true">
          {firstChars.map((char, idx) => (
            <motion.span
              key={`f-${idx}`}
              initial={shouldReduceMotion ? false : { y: "110%" }}
              animate={{ y: "0%" }}
              transition={{
                duration: 0.75,
                delay: idx * 0.035,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {char}
            </motion.span>
          ))}
        </span>
        <span className="h-line" aria-hidden="true">
          {lastChars.map((char, idx) => (
            <motion.span
              key={`l-${idx}`}
              initial={shouldReduceMotion ? false : { y: "110%" }}
              animate={{ y: "0%" }}
              transition={{
                duration: 0.75,
                delay: 0.14 + idx * 0.035,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      </h1>

      {/* Top-Right Editorial Facts Sheet */}
      <dl className="h-facts">
        <div>
          <dt className="font-mono-tech text-xs uppercase">Now</dt>
          <dd className="text-sm sm:text-[0.95rem]">{personal.currentRole}</dd>
        </div>
        <div>
          <dt className="font-mono-tech text-xs uppercase">Education</dt>
          <dd className="text-sm sm:text-[0.95rem]">
            {personal.education.shortDegree} &middot; WCE Sangli ({personal.education.cgpa}{" "}
            CGPA)
          </dd>
        </div>
        <div>
          <dt className="font-mono-tech text-xs uppercase">Links</dt>
          <dd className="h-icons">
            {socialItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-label={item.label}
                  data-tip={item.label}
                  style={{ "--c": item.color }}
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </dd>
        </div>
        <div>
          <dt className="font-mono-tech text-xs uppercase">Based in</dt>
          <dd className="text-sm sm:text-[0.95rem]">{personal.location}</dd>
        </div>
      </dl>

      {/* Bottom-Right Statement + Primary CTAs */}
      <div className="h-side">
        <p className="h-line-copy">
          {personal.heroStatement}{" "}
          <em>{personal.heroEmphasis}</em>
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#projects" className="btn-pill btn-pill--solid-light">
            <span>View Projects</span>
            <ArrowRight size={17} />
          </a>
          <a
            href={personal.resumeUrl}
            download
            className="btn-pill border-white/85 text-white hover:bg-white hover:text-[#0d0d12]"
          >
            <Download size={16} />
            <span>Download Resume</span>
          </a>
        </div>
      </div>
    </motion.section>
  );
}
