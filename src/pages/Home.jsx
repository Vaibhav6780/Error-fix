import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

import HeroReal from "../components/layout/HeroReal.jsx";
import About from "../components/layout/About.jsx";
import Blogs from "../components/layout/Blogs.jsx";
import Contact from "../components/layout/Contact.jsx";
import CoachingPillars from "../components/layout/CoachingPillars.jsx";

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    // If another page navigated here with state.scrollTo === "contact", scroll to contact
    if (location?.state && location.state.scrollTo === "contact") {
      const id = "contact";
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          // scroll accounting for sticky header
          const navbar = document.querySelector("header");
          const offset = (navbar?.offsetHeight || 80) + 8;
          const top = el.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: "smooth" });
        }
        // remove the state so back/forward doesn't re-trigger scrolling
        window.history.replaceState({}, document.title, window.location.pathname);
      }, 150);
    }
  }, [location]);

  return (
    <>
      <HeroReal />
      <About />
      <CoachingPillars />
      <Blogs />
      <Contact />
    </>
  );
}
