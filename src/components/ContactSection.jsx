import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  ArrowUpRight,
  FileDown,
  MessageCircle,
} from "lucide-react";
import { DESIGNER_PROFILE } from "../data/portfolioData";

const PROJECT_TYPES = [
  "Social Media Campaign",
  "YouTube Thumbnails",
  "Commercial / Bilingual Poster",
  "Brand Mark & Identity",
];

export default function ContactSection({ prefilledTopic }) {
  const [copied, setCopied] = useState(false);
  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0]);
  const [brief, setBrief] = useState("");
  const [senderName, setSenderName] = useState("");

  useEffect(() => {
    if (!prefilledTopic) return;
    setBrief(
      `Hi Aalekh, I saw "${prefilledTopic.title}" (${prefilledTopic.categoryLabel}) in your portfolio and would like to discuss a similar creative.`
    );
    if (prefilledTopic.category === "thumbnails") setSelectedType("YouTube Thumbnails");
    else if (prefilledTopic.category === "commercial")
      setSelectedType("Commercial / Bilingual Poster");
    else if (prefilledTopic.category === "identity") setSelectedType("Brand Mark & Identity");
    else setSelectedType("Social Media Campaign");
  }, [prefilledTopic]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DESIGNER_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${DESIGNER_PROFILE.email}`;
    }
  };

  const buildMessageBody = () => {
    const intro = senderName.trim() ? `From: ${senderName.trim()}\n` : "";
    const scope = `Project Type: ${selectedType}\n\n`;
    const body =
      brief.trim() ||
      `Hi Aalekh, I would like to collaborate with you on a ${selectedType} project.`;
    return `${intro}${scope}${body}`;
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry — ${selectedType}`);
    const body = encodeURIComponent(buildMessageBody());
    window.location.href = `mailto:${DESIGNER_PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const whatsappInquiryHref = `${DESIGNER_PROFILE.whatsappHref}?text=${encodeURIComponent(
    buildMessageBody()
  )}`;

  return (
    <footer
      id="contact"
      className="bg-[#111110] text-[#F6F4EF] pt-20 lg:pt-28 pb-12 border-t border-[#F6F4EF]/10"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-[#F6F4EF]/12">
          {/* Left Collaboration Pitch & Verified Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#E8AD14] mb-4">
                05 / Let’s Collaborate
              </p>

              <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.35rem] tracking-[-0.03em] leading-[1.04]">
                Let’s craft visuals your audience{" "}
                <span className="font-editorial italic font-normal text-[#E8AD14]">
                  can’t ignore.
                </span>
              </h2>

              <p className="mt-6 text-base text-[#F6F4EF]/70 max-w-lg leading-relaxed">
                Available for freelance brand campaigns, ongoing social media retainers, YouTube
                creator packaging, and agency collaborations.
              </p>
            </div>

            <div className="mt-10 space-y-4">
              {/* Email Row with Copy Action */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#1A1A18] border border-[#F6F4EF]/10">
                <a
                  href={`mailto:${DESIGNER_PROFILE.email}`}
                  className="flex items-center gap-3 text-sm sm:text-base font-medium hover:text-[#E8AD14] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#E8AD14] shrink-0" />
                  {DESIGNER_PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F6F4EF]/10 hover:bg-[#E8AD14] hover:text-[#121211] text-xs font-medium transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Phone & Location Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={DESIGNER_PROFILE.phoneHref}
                  className="flex items-center gap-3 p-4 rounded-xl bg-[#1A1A18] border border-[#F6F4EF]/10 hover:border-[#E8AD14]/50 transition-colors text-sm font-medium"
                >
                  <Phone className="w-4 h-4 text-[#E8AD14] shrink-0" />
                  {DESIGNER_PROFILE.phone}
                </a>

                <div className="flex items-center gap-3 p-4 rounded-xl bg-[#1A1A18] border border-[#F6F4EF]/10 text-sm text-[#F6F4EF]/80">
                  <MapPin className="w-4 h-4 text-[#E8AD14] shrink-0" />
                  {DESIGNER_PROFILE.location}
                </div>
              </div>

              {/* Original PDF Download Link */}
              <div className="pt-2">
                <a
                  href={DESIGNER_PROFILE.pdfPortfolio}
                  download="Aalekh-Bothara-Portfolio-2026.pdf"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#F6F4EF]/75 hover:text-[#E8AD14] transition-colors"
                >
                  <FileDown className="w-4 h-4" />
                  Download 2026 PDF Portfolio
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Quick Collaboration Composer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <form
              onSubmit={handleEmailSubmit}
              className="p-6 sm:p-8 rounded-2xl bg-[#1A1A18] border border-[#F6F4EF]/12 space-y-6"
            >
              <div>
                <h3 className="font-display font-bold text-xl text-[#F6F4EF]">
                  Start a Project Brief
                </h3>
                <p className="text-xs text-[#F6F4EF]/60 mt-1">
                  Choose a deliverable and launch directly via email or WhatsApp.
                </p>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[#F6F4EF]/65 mb-2.5">
                  Project Focus
                </label>
                <div className="flex flex-wrap gap-2">
                  {PROJECT_TYPES.map((type) => {
                    const active = selectedType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setSelectedType(type)}
                        className={`px-3.5 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? "bg-[#E8AD14] text-[#121211]"
                            : "bg-[#111110] text-[#F6F4EF]/75 border border-[#F6F4EF]/15 hover:border-[#F6F4EF]/35"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="sender-name"
                  className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[#F6F4EF]/65 mb-2"
                >
                  Your Name / Brand
                </label>
                <input
                  id="sender-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g., Studio Name or Creator Channel"
                  className="w-full px-4 py-3 rounded-xl bg-[#111110] border border-[#F6F4EF]/15 text-sm text-[#F6F4EF] placeholder:text-[#F6F4EF]/35 focus:outline-none focus:border-[#E8AD14]"
                />
              </div>

              <div>
                <label
                  htmlFor="project-brief"
                  className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[#F6F4EF]/65 mb-2"
                >
                  Project Details
                </label>
                <textarea
                  id="project-brief"
                  rows={4}
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="Share your brand, deliverables needed, language preference (English/Hindi/Marathi), or timeline..."
                  className="w-full px-4 py-3 rounded-xl bg-[#111110] border border-[#F6F4EF]/15 text-sm text-[#F6F4EF] placeholder:text-[#F6F4EF]/35 focus:outline-none focus:border-[#E8AD14] resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#E8AD14] text-[#121211] text-xs font-bold tracking-wider uppercase hover:bg-[#F6F4EF] transition-colors cursor-pointer"
                >
                  Send via Email
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href={whatsappInquiryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#F6F4EF]/20 text-[#F6F4EF] text-xs font-bold tracking-wider uppercase hover:border-[#E8AD14] hover:text-[#E8AD14] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Footer Bottom Plate */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F6F4EF]/55">
          <div className="flex items-center gap-3">
            <img
              src="/assets/brand/logo-dark.jpg"
              alt="Aalekh Bothara Monogram"
              width={26}
              height={26}
              className="w-6 h-6 rounded object-cover border border-[#F6F4EF]/15"
            />
            <span>© {DESIGNER_PROFILE.year} Aalekh Bothara. All original artworks reserved.</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-devanagari text-sm text-[#E8AD14]">
              {DESIGNER_PROFILE.thanksDevanagari}
            </span>
            <span>·</span>
            <a href="#top" className="hover:text-[#F6F4EF] transition-colors uppercase tracking-wider">
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
