import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BrandMark } from "./Icons";

const navLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Achievements", href: "#achievements" },
];

export default function Navbar({ theme, onToggleTheme, name }) {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const firstName = name.split(" ")[0];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <div className="pill-nav pointer-events-auto">
        <a
          href="#hero"
          aria-label={`${name} — Back to top`}
          className="pill-nav-mark"
        >
          <BrandMark size={28} />
          <span className="hidden xs:inline sm:inline">{firstName}</span>
        </a>

        <nav aria-label="Primary sections" className="hidden md:flex items-center">
          {navLinks.map((link) => {
            const id = link.href.slice(1);
            const isActive = active === id;
            return (
              <a
                key={link.href}
                href={link.href}
                className="relative px-3.5 py-2 text-[0.88rem] font-medium rounded-full transition-colors duration-200 hover:bg-white/10"
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    className="absolute inset-0 rounded-full bg-white/15"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 pl-1">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark" ? "Switch to editorial light mode" : "Switch to dark mode"
            }
            title={theme === "dark" ? "Light paper mode" : "Dark ink mode"}
            className="w-[38px] h-[38px] rounded-full bg-white/10 hover:bg-white/20 text-white grid place-items-center transition-colors cursor-pointer"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <a href="#contact" className="pill-nav-cta">
            <span>Let&apos;s talk</span>
            <ArrowUpRight size={15} />
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden w-[38px] h-[38px] rounded-full bg-white/10 hover:bg-white/20 text-white grid place-items-center transition-colors cursor-pointer"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden pointer-events-auto mx-auto mt-[4.5rem] w-[min(22rem,calc(100vw-2rem))] rounded-2xl border border-white/15 bg-[#0d0d12]/95 p-3 text-white shadow-2xl backdrop-blur-xl"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link, idx) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-white/90 hover:bg-white/10 transition-colors"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono-tech text-xs text-[#c6ff2e]">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
