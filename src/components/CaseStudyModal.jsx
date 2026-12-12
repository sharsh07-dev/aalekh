import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ArrowUpRight, Sun, Moon } from "lucide-react";

export default function CaseStudyModal({
  work,
  worksList,
  onClose,
  onNavigate,
  onCommission,
}) {
  const [darkStage, setDarkStage] = useState(true);

  const currentIndex = work ? worksList.findIndex((item) => item.id === work.id) : -1;

  useEffect(() => {
    if (!work) return;
    document.body.style.overflow = "hidden";

    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && currentIndex < worksList.length - 1) {
        onNavigate(worksList[currentIndex + 1]);
      }
      if (e.key === "ArrowLeft" && currentIndex > 0) {
        onNavigate(worksList[currentIndex - 1]);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [work, currentIndex, worksList, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {work && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Case study: ${work.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-[#121211]/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 lg:p-10"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1220px] max-h-[92vh] bg-[#FCFBF8] text-[#121211] rounded-2xl overflow-hidden shadow-2xl border border-[#121211]/15 grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Left Gallery Artwork Stage */}
            <div
              className={`lg:col-span-7 xl:col-span-8 relative flex flex-col justify-between p-4 sm:p-8 transition-colors duration-200 ${
                darkStage ? "bg-[#141413]" : "bg-[#ECE9E1]"
              }`}
            >
              <div className="flex items-center justify-between gap-3 z-10">
                <span
                  className={`text-[11px] font-mono tracking-wider uppercase ${
                    darkStage ? "text-[#F6F4EF]/65" : "text-[#5C5A55]"
                  }`}
                >
                  {String(currentIndex + 1).padStart(2, "0")} /{" "}
                  {String(worksList.length).padStart(2, "0")} · {work.width} × {work.height}px
                </span>

                <button
                  type="button"
                  onClick={() => setDarkStage((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                    darkStage
                      ? "border-[#F6F4EF]/20 text-[#F6F4EF]/85 hover:bg-[#F6F4EF]/10"
                      : "border-[#121211]/20 text-[#121211] hover:bg-[#121211]/5"
                  }`}
                >
                  {darkStage ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  {darkStage ? "Light Mat" : "Dark Mat"}
                </button>
              </div>

              <div className="my-auto py-4 flex items-center justify-center">
                <img
                  src={work.image}
                  alt={work.title}
                  width={work.width}
                  height={work.height}
                  className="max-h-[54vh] lg:max-h-[72vh] w-auto max-w-full object-contain rounded-lg shadow-2xl"
                />
              </div>

              {/* Prev / Next Controls */}
              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  disabled={currentIndex <= 0}
                  onClick={() => onNavigate(worksList[currentIndex - 1])}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                    darkStage
                      ? "border-[#F6F4EF]/20 text-[#F6F4EF] hover:bg-[#F6F4EF]/10"
                      : "border-[#121211]/20 text-[#121211] hover:bg-[#121211]/5"
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>

                <button
                  type="button"
                  disabled={currentIndex >= worksList.length - 1}
                  onClick={() => onNavigate(worksList[currentIndex + 1])}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                    darkStage
                      ? "border-[#F6F4EF]/20 text-[#F6F4EF] hover:bg-[#F6F4EF]/10"
                      : "border-[#121211]/20 text-[#121211] hover:bg-[#121211]/5"
                  }`}
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Editorial Case Study Panel */}
            <div className="lg:col-span-5 xl:col-span-4 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[40vh] lg:max-h-[92vh]">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#E8AD14]/20 text-[#121211] text-[11px] font-semibold tracking-wider uppercase">
                    {work.categoryLabel}
                  </span>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close case study"
                    className="p-2 -mr-2 -mt-2 rounded-full hover:bg-[#ECE9E1] text-[#121211] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <h3 className="mt-5 font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#121211] leading-tight">
                  {work.title}
                </h3>

                {/* Specs Table */}
                <dl className="mt-6 py-4 border-y border-[#121211]/12 grid grid-cols-2 gap-y-3 gap-x-4 text-xs">
                  <div>
                    <dt className="text-[#5C5A55] uppercase tracking-wider">Context</dt>
                    <dd className="font-semibold text-[#121211] mt-0.5">{work.client}</dd>
                  </div>
                  <div>
                    <dt className="text-[#5C5A55] uppercase tracking-wider">Format</dt>
                    <dd className="font-semibold text-[#121211] mt-0.5">{work.format}</dd>
                  </div>
                  <div>
                    <dt className="text-[#5C5A55] uppercase tracking-wider">Language</dt>
                    <dd className="font-semibold text-[#121211] mt-0.5">{work.language}</dd>
                  </div>
                  <div>
                    <dt className="text-[#5C5A55] uppercase tracking-wider">Canvas</dt>
                    <dd className="font-semibold text-[#121211] mt-0.5">
                      {work.width} × {work.height}
                    </dd>
                  </div>
                </dl>

                {/* Design Objective & Approach */}
                <div className="mt-6 space-y-5">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#B58105] mb-1.5">
                      Design Objective
                    </h4>
                    <p className="text-sm text-[#5C5A55] leading-relaxed">{work.objective}</p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#B58105] mb-1.5">
                      Visual Execution
                    </h4>
                    <p className="text-sm text-[#5C5A55] leading-relaxed">{work.approach}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-[#121211]/10 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => onCommission(work)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#121211] text-[#F6F4EF] text-xs font-semibold tracking-wider uppercase hover:bg-[#E8AD14] hover:text-[#121211] transition-colors cursor-pointer"
                >
                  Request Similar Creative
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
