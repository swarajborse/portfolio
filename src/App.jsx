import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ScrollDot from "./components/ScrollDot";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import About from "./components/About";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CaseStudyModal from "./components/CaseStudyModal";

import personal from "./data/personal";
import experience from "./data/experience";
import projects from "./data/projects";
import skills from "./data/skills";
import achievements from "./data/achievements";

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("sb-theme");
      return saved === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });

  const [modalState, setModalState] = useState({
    item: null,
    items: [],
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("sb-theme", theme);
    } catch {}
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const openProjectCaseStudy = (project) => {
    setModalState({ item: project, items: projects });
  };

  const openExperienceCaseStudy = (expItem) => {
    setModalState({ item: expItem, items: experience });
  };

  const closeCaseStudy = () => {
    setModalState({ item: null, items: [] });
  };

  const selectModalItem = (item) => {
    setModalState((prev) => ({ ...prev, item }));
  };

  return (
    <>
      <ScrollDot />
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        name={personal.name}
      />

      <main>
        <Hero personal={personal} />
        <Experience
          experience={experience}
          education={personal.education}
          onSelectExperience={openExperienceCaseStudy}
        />
        <Projects
          projects={projects}
          onSelectProject={openProjectCaseStudy}
        />
        <Skills skills={skills} />
        <About personal={personal} />
        <Achievements achievements={achievements} />
        <Contact personal={personal} />
      </main>

      <Footer personal={personal} />

      <CaseStudyModal
        item={modalState.item}
        items={modalState.items}
        onClose={closeCaseStudy}
        onSelectItem={selectModalItem}
      />
    </>
  );
}
