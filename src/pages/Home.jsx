import HeroReal from "../components/layout/HeroReal.jsx";
import About from "../components/layout/About.jsx";
import Blogs from "../components/layout/Blogs.jsx";
import Contact from "../components/layout/Contact.jsx";
import CoachingPillars from '../components/layout/CoachingPillars.jsx'
export default function Home() {

  return (
    <>
      <HeroReal />
      <About />
      <CoachingPillars/>
      <Blogs />
      <Contact/>
    </>
  );
}
