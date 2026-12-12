import { motion } from "framer-motion";
import { DESIGNER_PROFILE } from "../data/portfolioData";

const LANGUAGE_SCRIPTS = [
  { name: "English", script: "English", role: "Commercial & Creator Copy" },
  { name: "Hindi", script: "हिन्दी", role: "National Campaigns" },
  { name: "Marathi", script: "मराठी", role: "Regional Brand Storytelling" },
];

export default function SkillsExpertise() {
  return (
    <section id="expertise" className="py-20 lg:py-28 border-t border-[#121211]/10 bg-[#FCFBF8]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#121211]/12">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#B58105] mb-3">
              03 / Skills &amp; Expertise
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.025em] text-[#121211] leading-[1.06]">
              Capabilities built for{" "}
              <span className="font-editorial italic font-normal text-[1.08em]">
                attention &amp; conversion.
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#5C5A55] max-w-md leading-relaxed">
            Focused on practical design execution—combining disciplined composition, bilingual
            typography, and fast creative iteration.
          </p>
        </div>

        {/* Minimal Editorial Index Rows (No Generic Progress Bars) */}
        <div className="divide-y divide-[#121211]/10">
          {DESIGNER_PROFILE.skills.map((skill, idx) => (
            <motion.div
              key={skill.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start lg:items-center transition-colors hover:bg-[#F6F4EF]/70 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl"
            >
              <div className="lg:col-span-1 flex items-center gap-3">
                <span className="font-mono text-xs font-semibold text-[#B58105]">
                  {skill.index}
                </span>
                <span className="hidden lg:inline-block w-4 h-[1px] bg-[#121211]/20 group-hover:w-6 group-hover:bg-[#E8AD14] transition-all" />
              </div>

              <div className="lg:col-span-4">
                <h3 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-[#121211]">
                  {skill.title}
                </h3>
              </div>

              <div className="lg:col-span-4">
                <p className="text-sm text-[#5C5A55] leading-relaxed">{skill.detail}</p>
              </div>

              <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-2">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-[#ECE9E1] text-[#121211] text-[11px] font-medium tracking-wide"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Languages & Core Software Band */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 p-6 sm:p-8 rounded-2xl bg-[#F6F4EF] border border-[#121211]/10">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#B58105] mb-5">
              Working Languages &amp; Script Fluency
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {LANGUAGE_SCRIPTS.map((lang) => (
                <div
                  key={lang.name}
                  className="p-4 rounded-xl bg-[#FCFBF8] border border-[#121211]/8"
                >
                  <div className="font-devanagari font-bold text-2xl text-[#121211]">
                    {lang.script}
                  </div>
                  <div className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#121211]">
                    {lang.name}
                  </div>
                  <div className="text-xs text-[#5C5A55] mt-0.5">{lang.role}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 p-6 sm:p-8 rounded-2xl bg-[#121211] text-[#F6F4EF] flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#E8AD14]">
                Primary Design Suite
              </div>
              <div className="mt-4 font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
                Canva
              </div>
              <p className="mt-2 text-sm text-[#F6F4EF]/70 leading-relaxed">
                End-to-end production workflow for rapid brand campaigns, photo compositing,
                typography systems, and social templates.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#F6F4EF]/15 flex items-center justify-between text-xs text-[#F6F4EF]/65">
              <span>Production Speed</span>
              <span className="text-[#E8AD14] font-semibold">500+ Deliverables</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
