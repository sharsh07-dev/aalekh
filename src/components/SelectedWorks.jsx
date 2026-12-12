import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { PORTFOLIO_WORKS, WORK_CATEGORIES } from "../data/portfolioData";

export default function SelectedWorks({ activeCategory, onCategoryChange, onSelectWork }) {
  const [hoveredId, setHoveredId] = useState(null);

  const counts = useMemo(() => {
    const map = {
      featured: PORTFOLIO_WORKS.filter((w) => w.featured).length,
      all: PORTFOLIO_WORKS.length,
    };
    for (const w of PORTFOLIO_WORKS) {
      map[w.category] = (map[w.category] || 0) + 1;
    }
    return map;
  }, []);

  const displayedWorks = useMemo(() => {
    if (activeCategory === "all") return PORTFOLIO_WORKS;
    if (activeCategory === "featured") return PORTFOLIO_WORKS.filter((w) => w.featured);
    return PORTFOLIO_WORKS.filter((w) => w.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="works" className="py-20 lg:py-28 border-t border-[#121211]/10 bg-[#FCFBF8]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#121211]/12">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#B58105] mb-3">
              01 / Selected Works
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.025em] text-[#121211] leading-[1.06]">
              Crafted across brands,{" "}
              <span className="font-editorial italic font-normal text-[1.08em]">
                formats &amp; scripts.
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#5C5A55] max-w-md leading-relaxed">
            Every artwork is presented in its original aspect ratio with zero cropping. Click any
            piece to inspect the full-resolution design and creative rationale.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2 sm:gap-2.5"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {WORK_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(cat.id)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? "text-[#F6F4EF]"
                    : "text-[#5C5A55] hover:text-[#121211] bg-[#ECE9E1]/70 hover:bg-[#ECE9E1]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeWorkTab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#121211] -z-0"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {cat.label}
                  <span
                    className={`text-[11px] font-mono ${
                      isActive ? "text-[#E8AD14]" : "text-[#5C5A55]/75"
                    }`}
                  >
                    {counts[cat.id] ?? 0}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Varied-Proportion Editorial Masonry Grid (Zero Cropping) */}
        <motion.div
          layout
          className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-7 space-y-7"
        >
          <AnimatePresence mode="popLayout">
            {displayedWorks.map((work, index) => {
              const isDimmed = hoveredId !== null && hoveredId !== work.id;
              return (
                <motion.article
                  key={work.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(index * 0.035, 0.28),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`break-inside-avoid group transition-opacity duration-300 ${
                    isDimmed ? "opacity-75" : "opacity-100"
                  }`}
                  onMouseEnter={() => setHoveredId(work.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <button
                    type="button"
                    data-cursor="view"
                    onClick={() => onSelectWork(work)}
                    className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8AD14] rounded-xl cursor-pointer"
                  >
                    {/* Exact native aspect ratio frame so nothing is ever cropped */}
                    <div
                      className="relative w-full overflow-hidden rounded-xl bg-[#ECE9E1] border border-[#121211]/10 shadow-[0_14px_34px_-22px_rgba(18,18,17,0.35)] transition-all duration-300 group-hover:shadow-[0_24px_48px_-20px_rgba(18,18,17,0.45)] group-hover:border-[#121211]/25"
                      style={{ aspectRatio: `${work.width} / ${work.height}` }}
                    >
                      <img
                        src={work.image}
                        alt={`${work.title} — ${work.categoryLabel}`}
                        width={work.width}
                        height={work.height}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                      />

                      {/* Subtle top-right open indicator on hover */}
                      <div className="pointer-events-none absolute top-3 right-3 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#121211]/90 text-[#F6F4EF] shadow-lg">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>

                    {/* Minimal Editorial Plate Caption */}
                    <div className="pt-3.5 px-0.5 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display font-bold text-base sm:text-[17px] text-[#121211] leading-snug group-hover:text-[#B58105] transition-colors">
                          {work.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#5C5A55] tracking-wide">
                          {work.categoryLabel} · {work.format}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] text-[#5C5A55]/80 pt-1 shrink-0">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Expand Complete Archive CTA when viewing Curated Highlights */}
        {activeCategory === "featured" && (
          <div className="mt-14 pt-10 border-t border-[#121211]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-[#5C5A55]">
              Showing{" "}
              <span className="font-semibold text-[#121211]">{displayedWorks.length}</span>{" "}
              curated highlights from{" "}
              <span className="font-semibold text-[#121211]">{PORTFOLIO_WORKS.length}</span>{" "}
              uploaded portfolio pieces.
            </div>
            <button
              type="button"
              onClick={() => onCategoryChange("all")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#121211] text-[#F6F4EF] text-xs font-semibold tracking-wider uppercase hover:bg-[#E8AD14] hover:text-[#121211] transition-colors cursor-pointer"
            >
              <Layers className="w-4 h-4" />
              View Complete Archive ({PORTFOLIO_WORKS.length})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
