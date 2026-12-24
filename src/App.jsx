import { useRef, useState } from "react";
import { NAV_ITEMS } from "./config/site.js";
import { useReveal } from "./hooks/useReveal.js";
import { useScrollSpy } from "./hooks/useScrollSpy.js";
import AmbientCanvas from "./components/visuals/AmbientCanvas.jsx";
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import HeroSection from "./components/sections/HeroSection.jsx";
import AboutSection from "./components/sections/AboutSection.jsx";
import EducationSection from "./components/sections/EducationSection.jsx";
import ResearchSection from "./components/sections/ResearchSection.jsx";
import ProjectsSection from "./components/sections/ProjectsSection.jsx";
import ExperienceSection from "./components/sections/ExperienceSection.jsx";
import SkillsSection from "./components/sections/SkillsSection.jsx";
import LeadershipSection from "./components/sections/LeadershipSection.jsx";
import ContactSection from "./components/sections/ContactSection.jsx";
import GitHubActivity from "./components/GitHubActivity.jsx";
import ProjectModal from "./components/ProjectModal.jsx";
import ResumeModal from "./components/ResumeModal.jsx";
import PortfolioChatbot from "./components/PortfolioChatbot.jsx";

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState("");
  const toastTimerRef = useRef(null);

  useReveal();
  const { scrollPct, scrolled, activeNav } = useScrollSpy(NAV_ITEMS);

  const notify = (msg) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(""), 2400);
  };

  return (
    <div className="app-shell">
      <AmbientCanvas />
      <div className="progress-bar" style={{ width: `${scrollPct}%` }} aria-hidden="true" />

      <Navbar
        scrolled={scrolled}
        activeNav={activeNav}
        drawerOpen={drawerOpen}
        onToggleDrawer={() => setDrawerOpen((v) => !v)}
        onCloseDrawer={() => setDrawerOpen(false)}
      />

      <main id="top">
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <AboutSection />
        <EducationSection />
        <ResearchSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ExperienceSection />
        <SkillsSection />
        <LeadershipSection />

        <section className="section section-alt">
          <div className="container reveal">
            <GitHubActivity />
          </div>
        </section>

        <ContactSection onNotify={notify} />
      </main>

      <Footer scrolled={scrolled} toast={toast} />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <PortfolioChatbot />
    </div>
  );
}
