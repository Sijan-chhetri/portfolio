import { useState } from "react";
import "./index.css";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ExperienceSection from "./components/ExperienceSection";
import ServicesSection from "./components/ServicesSection";
import ProjectsSection from "./components/ProjectsSection";
import FAQSection from "./components/FAQSection";
import ChatWidget from "./components/ChatWidget";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";

// Privacy Policy
import DuroPrivacyPolicy from "./pages/DuroPrivacy";
import DuroPrivacyPolicy from "./pages/loyalityprivacy";

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("sijan-dark-mode");
    return saved === null ? true : saved === "true";
  });

  const [loaded, setLoaded] = useState(false);

  const toggleDark = () => {
    setDarkMode((d) => {
      const next = !d;

      localStorage.setItem("sijan-dark-mode", String(next));

      if (next) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }

      return next;
    });
  };

  // Get current URL path
  const path = window.location.pathname;

  // DURO Privacy Policy
  if (path === "/privacy-policy" || path === "/privacy-policy/") {
    return <DuroPrivacyPolicy />;
  }

  if (path === "/loyalty-privacy-policy") {
    return <LoyalityPrivacy />;
  }



 

  // Main Website
  return (
    <div>
      {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}

      <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-[#f8f5f0] font-sans antialiased overflow-x-hidden">
        <Navbar darkMode={darkMode} toggleDark={toggleDark} />

        <HeroSection />

        <AboutSection />

        <ExperienceSection />

        <ServicesSection />

        <ProjectsSection />

        <FAQSection />

        <ContactSection />

        <Footer />

        <ChatWidget />
      </div>
    </div>
  );
}
