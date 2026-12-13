import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { DESIGNER_PROFILE } from "../data/portfolioData";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-24 overflow-hidden bg-grain"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Eyebrow Row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#121211]/12"
        >
          <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#5C5A55]">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#E8AD14]" />
            <span>{DESIGNER_PROFILE.role}</span>
            <span className="text-[#121211]/25">/</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#B58105]" />
              Mumbai, India
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs tracking-[0.14em] uppercase text-[#5C5A55]">
            <span className="font-devanagari font-semibold text-sm text-[#121211] normal-case tracking-normal">
              {DESIGNER_PROFILE.devanagariTag}
            </span>
            <span className="text-[#121211]/25">·</span>
            <span>Edition {DESIGNER_PROFILE.year}</span>
          </div>
        </motion.div>

        {/* Asymmetrical Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-10 lg:pt-14">
          {/* Left Typographic Composition */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col justify-between">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#B58105] mb-4">
                {DESIGNER_PROFILE.name} — Creative Identity
              </p>

              <h1 className="font-display font-extrabold text-[2.45rem] sm:text-5xl md:text-6xl xl:text-[4.35rem] leading-[1.02] tracking-[-0.03em] text-[#121211]">
                Visual stories{" "}
                <span className="font-editorial italic font-normal text-[1.08em] text-[#121211]">
                  engineered
                </span>{" "}
                to stop the scroll.
              </h1>

              <p className="mt-6 sm:mt-8 text-base sm:text-lg lg:text-[1.15rem] leading-relaxed text-[#5C5A55] max-w-2xl">
                {DESIGNER_PROFILE.subheadline}
              </p>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-9 sm:mt-11 flex flex-wrap items-center gap-4"
            >
              <a
                href="#works"
                className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#121211] text-[#F6F4EF] text-sm font-semibold tracking-wide hover:bg-[#E8AD14] hover:text-[#121211] transition-all duration-200 shadow-sm"
              >
                Explore My Work
                <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2 px-7 py-4 rounded-full border border-[#121211]/25 bg-[#FCFBF8]/60 text-[#121211] text-sm font-semibold tracking-wide hover:border-[#121211] hover:bg-[#ECE9E1] transition-all duration-200"
              >
                Let’s Collaborate
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>

            {/* Verified Editorial Metrics Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-12 lg:mt-16 pt-8 border-t border-[#121211]/12 grid grid-cols-2 sm:grid-cols-4 gap-6"
            >
              {DESIGNER_PROFILE.metrics.map((item) => (
                <div key={item.label}>
                  <div className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#121211]">
                    {item.value}
                  </div>
                  <div className="text-xs text-[#5C5A55] mt-1 leading-snug">{item.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Real Designer Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 xl:col-span-4"
          >
            <div className="relative max-w-[400px] mx-auto lg:ml-auto lg:mr-0">
              {/* Subtle offset editorial frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-2.5 sm:-inset-3 rounded-2xl border border-[#121211]/15 translate-x-2 translate-y-2 pointer-events-none"
              />

              <div className="relative rounded-2xl overflow-hidden bg-[#ECE9E1] border border-[#121211]/12 shadow-[0_24px_60px_-24px_rgba(18,18,17,0.28)]">
                {/* Preserve full 1065x1599 portrait ratio without cropping head or shoulders */}
                <div className="aspect-[1065/1599] w-full overflow-hidden">
                  <img
                    src={DESIGNER_PROFILE.portrait}
                    alt="Aalekh Bothara — Graphic Designer"
                    width={1065}
                    height={1599}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Minimal Gallery Plate Caption */}
                <div className="px-4 py-3.5 bg-[#FCFBF8] border-t border-[#121211]/10 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-display font-bold text-xs tracking-[0.12em] uppercase text-[#121211]">
                      {DESIGNER_PROFILE.name}
                    </div>
                    <div className="text-[11px] text-[#5C5A55]">
                      Founder — GRAPHkar Creative Design Studio
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#E8AD14]/20 text-[#121211] text-[10px] font-bold tracking-[0.12em] uppercase">
                    Available
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
