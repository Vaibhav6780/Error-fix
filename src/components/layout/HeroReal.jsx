// HeroReal.jsx
import { Button } from '../ui/Button.jsx';
import heroImageAI from '../../assets/hero-fitness.jpg';
import { useNavigate } from 'react-router-dom';

function HeroReal() {
  const navigate = useNavigate();
  const scrollToContact = () => {
    // you navigate to root and use state to scroll there
    navigate('/', { state: { scrollTo: 'contact' } });
  };

  return (
    <section
      id="hero"
      className="relative bg-background"
      aria-label="Hero section with call to action"
    >
      {/* If header is fixed, ensure body has padding-top equal to header height (see global notes) */}
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Side - Text Content */}
          <div className="flex flex-col justify-center space-y-6">
            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              TRANSFORM YOUR HEALTH
              <br />
              <span className="block">UNLOCK YOUR POTENTIAL</span>
            </h1>

            <p className="text-lg text-muted-foreground sm:text-xl">
              Personal Training and Holistic Coaching that builds strength, mindset, and a sustainable routine.
            </p>

            <div>
              <Button
                onClick={scrollToContact}
                variant="hero"
                size="xl"
                className="relative"
              >
                Start Your Transformation
              </Button>
            </div>
          </div>

          {/* Right Side - Image (constrained responsive box) */}
          <div className="flex items-center justify-center">
            <div className="w-full max-w-md overflow-hidden rounded-2xl shadow-lg">
              <img
                src={heroImageAI}
                alt="Personal training and fitness coaching"
                loading="lazy"
                className="block h-72 w-full object-cover sm:h-80 md:h-96"
              />
              {/* subtle gradient overlay if needed */}
             
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroReal;
