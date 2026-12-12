import { motion } from "framer-motion";
import { DESIGNER_PROFILE } from "../data/portfolioData";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 lg:py-28 border-t border-[#121211]/10 bg-[#F6F4EF]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Intro Column */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#B58105] mb-3">
              04 / Experience &amp; Milestones
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.025em] text-[#121211] leading-[1.08]">
              Practical roles &amp;{" "}
              <span className="font-editorial italic font-normal text-[1.08em]">
                real-world
              </span>{" "}
              impact.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5C5A55] leading-relaxed">
              Verified roles across non-profit digital outreach, startup creative production, and
              independent client commissions.
            </p>
          </div>

          {/* Right Experience & Education Timeline */}
          <div className="lg:col-span-8 space-y-12">
            {/* Experience Block */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#5C5A55] pb-4 border-b border-[#121211]/12">
                Professional Experience
              </h3>

              <div className="divide-y divide-[#121211]/10">
                {DESIGNER_PROFILE.experience.map((item, idx) => (
                  <motion.div
                    key={item.organization}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
                  >
                    <div className="sm:col-span-4">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#121211]/20 bg-[#FCFBF8] text-xs font-medium text-[#121211]">
                        {item.status === "Current" && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E8AD14]" />
                        )}
                        {item.period}
                      </span>
                    </div>

                    <div className="sm:col-span-8">
                      <h4 className="font-display font-bold text-xl text-[#121211]">
                        {item.organization}
                      </h4>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B58105] mt-1">
                        {item.role}
                      </p>
                      <p className="mt-3 text-sm text-[#5C5A55] leading-relaxed">{item.summary}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education Block */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#5C5A55] pb-4 border-b border-[#121211]/12">
                Education
              </h3>

              <div className="divide-y divide-[#121211]/10">
                {DESIGNER_PROFILE.education.map((edu, idx) => (
                  <motion.div
                    key={edu.year + edu.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-center"
                  >
                    <div className="sm:col-span-4">
                      <span className="font-mono text-sm font-semibold text-[#121211]">
                        {edu.year}
                      </span>
                    </div>
                    <div className="sm:col-span-5 font-display font-bold text-lg text-[#121211]">
                      {edu.title}
                    </div>
                    <div className="sm:col-span-3 sm:text-right text-sm font-medium text-[#5C5A55]">
                      {edu.detail}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
