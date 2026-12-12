import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { DESIGNER_PROFILE } from "../data/portfolioData";

const NAV_LINKS = [
  { label: "Works", href: "#works" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#F6F4EF]/90 backdrop-blur-md border-b border-[#121211]/10 py-3.5"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          <a
            href="#top"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8AD14] rounded-sm"
          >
            <img
              src="/assets/brand/logo-dark.jpg"
              alt="Aalekh Bothara Monogram"
              width={32}
              height={32}
              className="w-8 h-8 rounded-md object-cover border border-[#121211]/15"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-sm sm:text-[15px] tracking-tight text-[#121211]">
                AALEKH BOTHARA
              </span>
              <span className="text-[11px] tracking-[0.14em] uppercase text-[#5C5A55] mt-0.5">
                <span className="font-devanagari normal-case tracking-normal text-[#B58105] font-semibold">
                  {DESIGNER_PROFILE.devanagariTag}
                </span>{" "}
                · {DESIGNER_PROFILE.year}
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium text-[#121211]/80 hover:text-[#121211] transition-colors py-1 group"
              >
                {link.label}
                <span className="absolute left-0 -bottom-0.5 w-0 h-[1.5px] bg-[#E8AD14] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#121211] text-[#F6F4EF] text-xs font-semibold tracking-wider uppercase hover:bg-[#E8AD14] hover:text-[#121211] transition-colors duration-200"
            >
              Let’s Talk
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="md:hidden p-2 rounded-full border border-[#121211]/15 text-[#121211] hover:bg-[#ECE9E1] transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#121211] text-[#F6F4EF] flex flex-col justify-between p-6 sm:p-10 md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-sm tracking-wider uppercase text-[#E8AD14]">
                Aalekh Bothara
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-full border border-[#F6F4EF]/20 text-[#F6F4EF]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-5 my-auto" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx }}
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight hover:text-[#E8AD14] transition-colors flex items-baseline gap-4"
                >
                  <span className="text-xs font-mono text-[#E8AD14]">0{idx + 1}</span>
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="pt-6 border-t border-[#F6F4EF]/15 flex flex-col gap-2 text-sm text-[#F6F4EF]/75">
              <a href={`mailto:${DESIGNER_PROFILE.email}`} className="hover:text-[#E8AD14]">
                {DESIGNER_PROFILE.email}
              </a>
              <a href={DESIGNER_PROFILE.phoneHref} className="hover:text-[#E8AD14]">
                {DESIGNER_PROFILE.phone}
              </a>
              <span>{DESIGNER_PROFILE.location}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
