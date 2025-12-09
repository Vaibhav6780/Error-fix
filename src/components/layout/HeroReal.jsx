import { Button } from '../ui/Button.jsx';
import heroImage from '../../assets/AboutThomass.png';
import heroImageAI from '../../assets/hero-fitness.jpg';
import { useNavigate } from 'react-router-dom';
function HeroReal() {
  const navigate =useNavigate();
  const scrolltoSection = (ID) => {
    const element = document.getElementById(ID);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  const scrollToContact = () => {
    navigate("/", { state: { scrollTo: "contact" } });
  };
  return (
    <section
      id="hero"
      className="relative min-h-[90vh] overflow-hidden bg-background "
    >
      <div className="container px-4 py-20">
        <div className="grid min-h-[85vh] items-center gap-12 lg:grid-cols-2">
          {/* Left Side - Text Content */}
          <div className="flex flex-col justify-center space-y-6">
            <h1 className=" text-xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              TRANSFORM YOUR HEALTH
              <br />
              UNLOCK YOUR POTENTIAL

            </h1>
            <p className="text-xl text-muted-foreground sm:text-2xl">
              Personal Training and Holistic Coaching that builds strength, mindset, and
              sustainable routine.
            </p>
            <div>
              <Button
                onClick={() => scrollToContact("contact")}
                variant="hero"
                size="xl"
                className="group relative left-50"

              >
                Start Your Transformation

              </Button>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="relative flex items-center justify-center">
            <div className="relative aspect-square w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl">
              <img
                src={heroImageAI}
                alt="Personal training and fitness coaching"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default HeroReal;