import { useMemo, useState } from "react";
import { MotionConfig } from "framer-motion";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SelectedWorks from "./components/SelectedWorks";
import CaseStudyModal from "./components/CaseStudyModal";
import AboutSection from "./components/AboutSection";
import SkillsExpertise from "./components/SkillsExpertise";
import ExperienceSection from "./components/ExperienceSection";
import ContactSection from "./components/ContactSection";
import { PORTFOLIO_WORKS } from "./data/portfolioData";

export default function App() {
  const [activeCategory, setActiveCategory] = useState("featured");
  const [selectedWork, setSelectedWork] = useState(null);
  const [prefilledTopic, setPrefilledTopic] = useState(null);

  const activeWorksList = useMemo(() => {
    if (activeCategory === "all") return PORTFOLIO_WORKS;
    if (activeCategory === "featured") return PORTFOLIO_WORKS.filter((w) => w.featured);
    return PORTFOLIO_WORKS.filter((w) => w.category === activeCategory);
  }, [activeCategory]);

  const handleCommissionFromModal = (work) => {
    setSelectedWork(null);
    setPrefilledTopic(work);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F4EF] text-[#121211]">
        <CustomCursor />
        <Navbar />

        <main>
          <Hero />
          <SelectedWorks
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onSelectWork={setSelectedWork}
          />
          <AboutSection />
          <SkillsExpertise />
          <ExperienceSection />
        </main>

        <ContactSection prefilledTopic={prefilledTopic} />

        <CaseStudyModal
          work={selectedWork}
          worksList={activeWorksList}
          onClose={() => setSelectedWork(null)}
          onNavigate={setSelectedWork}
          onCommission={handleCommissionFromModal}
        />
      </div>
    </MotionConfig>
  );
}
