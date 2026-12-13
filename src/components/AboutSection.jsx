import { motion } from "framer-motion";
import { DESIGNER_PROFILE } from "../data/portfolioData";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 border-t border-[#121211]/10 bg-[#F6F4EF]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Portrait & Studio Mark Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#B58105] mb-4">
              02 / About Me
            </p>

            <div className="relative rounded-2xl overflow-hidden bg-[#ECE9E1] border border-[#121211]/12 max-w-[440px]">
              <div className="aspect-[1065/1599] w-full">
                <img
                  src={DESIGNER_PROFILE.portrait}
                  alt="Portrait of Aalekh Bothara"
                  width={1065}
                  height={1599}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-4 bg-[#FCFBF8] border-t border-[#121211]/10 flex items-center justify-between">
                <div>
                  <p className="font-display font-bold text-sm text-[#121211]">
                    {DESIGNER_PROFILE.fullName}
                  </p>
                  <p className="text-xs text-[#5C5A55]">
                    Founder — GRAPHkar Creative Design Studio · Mumbai
                  </p>
                </div>
                <img
                  src="/assets/brand/logo-light.jpg"
                  alt="Designer Monogram"
                  width={36}
                  height={36}
                  className="w-9 h-9 rounded-md object-cover border border-[#121211]/10"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 space-y-10"
          >
            <div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.025em] text-[#121211] leading-[1.08]">
                Turning brand messages into{" "}
                <span className="font-editorial italic font-normal text-[1.08em]">
                  unmistakable
                </span>{" "}
                visual clarity.
              </h2>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#121211]/85">
                {DESIGNER_PROFILE.about.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-[#121211]/12">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#B58105] mb-3">
                  Design Philosophy
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#5C5A55]">
                  {DESIGNER_PROFILE.about.philosophy}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#B58105] mb-3">
                  Problem-Solving Approach
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#5C5A55]">
                  {DESIGNER_PROFILE.about.approach}
                </p>
              </div>
            </div>

            {/* Creative Interests */}
            <div className="pt-8 border-t border-[#121211]/12">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#B58105] mb-4">
                Creative Interests &amp; Focus Areas
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {DESIGNER_PROFILE.about.interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-4 py-2 rounded-full bg-[#FCFBF8] border border-[#121211]/12 text-xs sm:text-sm font-medium text-[#121211]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
