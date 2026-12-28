import { useEffect, useRef, useState } from "react";
import "./App.css";

import AdminDashboard from "./admin/AdminDashboard";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import MyStorySection from "./components/MyStorySection";
import InteractiveDoorsSection from "./components/InteractiveDoorsSection";
import ProjectGallery from "./components/ProjectGallery";
import AchievementsSection from "./components/AchievementsSection";
import ContactSection from "./components/ContactSection";

function App() {
  const [atmosphere, setAtmosphere] = useState("charcoal");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLightNav, setIsLightNav] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [focusedProjectTitle, setFocusedProjectTitle] = useState(null);

  const [visibleSections, setVisibleSections] = useState({
    story: false,
    doors: false,
    projects: false,
    achievements: false,
    contact: false,
  });

  const heroRef = useRef(null);
  const storyRef = useRef(null);
  const doorsRef = useRef(null);
  const projectsRef = useRef(null);
  const achievementsRef = useRef(null);
  const contactRef = useRef(null);

  const isAdminRoute = window.location.pathname === "/admin";

  useEffect(() => {
    if (isAdminRoute) return;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isAdminRoute]);

  useEffect(() => {
    if (isAdminRoute) return;

    const observers = [];

    if (heroRef.current) {
      const navObserver = new IntersectionObserver(
        ([entry]) => {
          setIsLightNav(!entry.isIntersecting);
        },
        { threshold: 0.14 }
      );
      navObserver.observe(heroRef.current);
      observers.push(navObserver);
    }

    const sectionPairs = [
      { key: "hero", ref: heroRef, navId: "hero" },
      { key: "story", ref: storyRef, navId: "story" },
      { key: "doors", ref: doorsRef, navId: "projects" },
      { key: "projects", ref: projectsRef, navId: "projects" },
      { key: "achievements", ref: achievementsRef, navId: "achievements" },
      { key: "contact", ref: contactRef, navId: "contact" },
    ];

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const matched = sectionPairs.find(
              (item) => item.ref.current === entry.target
            );
            if (matched && matched.key !== "hero") {
              setVisibleSections((prev) =>
                prev[matched.key] ? prev : { ...prev, [matched.key]: true }
              );
            }
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -20px 0px" }
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const matched = sectionPairs.find(
              (item) => item.ref.current === entry.target
            );
            if (matched) {
              setActiveSection(matched.navId);
            }
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
    );

    sectionPairs.forEach(({ ref }) => {
      if (ref.current) {
        revealObserver.observe(ref.current);
        activeObserver.observe(ref.current);
      }
    });

    observers.push(revealObserver, activeObserver);

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [isAdminRoute]);

  if (isAdminRoute) {
    return <AdminDashboard />;
  }

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleToggleAtmosphere = () => {
    setAtmosphere((prev) => (prev === "charcoal" ? "warm" : "charcoal"));
  };

  const handleSelectDoorProject = (projectTitle) => {
    setFocusedProjectTitle(projectTitle);
    scrollToSection("projects");
  };

  return (
    <div className="portfolio-shell" id="top">
      <Navbar
        isScrolled={isScrolled}
        isLightNav={isLightNav}
        activeSection={activeSection}
        onNavigate={scrollToSection}
      />

      <main>
        <HeroSection
          heroRef={heroRef}
          atmosphere={atmosphere}
          onToggleAtmosphere={handleToggleAtmosphere}
          onNavigate={scrollToSection}
        />

        <MyStorySection
          visible={visibleSections.story}
          sectionRef={storyRef}
        />

        <InteractiveDoorsSection
          visible={visibleSections.doors}
          sectionRef={doorsRef}
          onSelectDoorProject={handleSelectDoorProject}
        />

        <ProjectGallery
          visible={visibleSections.projects}
          sectionRef={projectsRef}
          focusedProjectTitle={focusedProjectTitle}
          onFocusProject={setFocusedProjectTitle}
        />

        <AchievementsSection
          visible={visibleSections.achievements}
          sectionRef={achievementsRef}
        />

        <ContactSection
          visible={visibleSections.contact}
          sectionRef={contactRef}
          onNavigate={scrollToSection}
        />
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <span>DESIGNED WITH CURIOSITY</span>
          <span>KEERTHANA © 2026</span>
          <button
            type="button"
            className="footer-top-btn"
            onClick={() => scrollToSection("hero")}
          >
            BACK TO TOP ↑
          </button>
        </div>
      </footer>
    </div>
  );
}

export default App;
