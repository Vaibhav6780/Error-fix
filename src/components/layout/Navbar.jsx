import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from '../ui/Button.jsx';
import { Link, useLocation, useNavigate } from "react-router-dom";
import DFC_LOGO from '../../assets/DFC_LOGO.avif'

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [coachingDropdownOpen, setCoachingDropdownOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  // Smooth scroll that accounts for sticky header height
  const scrollToIdWithOffset = (id, extraOffset = 8) => {
    const el = document.getElementById(id);
    if (!el) return;
    const navbar = document.querySelector("header");
    const offset = (navbar?.offsetHeight || 80) + extraOffset;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  // Go to home and optionally scroll to a section (or top)
  const goHomeAndScroll = (idToScroll) => {
    const doScroll = () => {
      if (idToScroll) scrollToIdWithOffset(idToScroll);
      else window.scrollTo({ top: 0, behavior: "smooth" });
    };

    if (isHome) {
      doScroll();
    } else {
      navigate("/");
      // wait for home to mount, then scroll
      setTimeout(doScroll, 160);
    }
    setMobileMenuOpen(false);
  };

  // Coaching dropdown click handler
  const handleCoachingClick = (item) => {
    if (item === "Personal Training") {
      navigate("/personal-training");
    }
    else if (item === "Online Training") {
      navigate("/online-training");
    }
    else if (item === "Nutrition Coaching") {
      navigate("/nutrition-coaching"); 
    }
    else if (item === "NLP & Mindset") {
      navigate("/nlp-fitness");
    }
    else if (item === "NDIS Support") {
      navigate("/ndis"); 
    }
    else {
      // fallback → scroll to home coaching section
      goHomeAndScroll("coaching");
    }

    setCoachingDropdownOpen(false);
    setMobileMenuOpen(false);
  };


  // Route navigations for Blog / Testimonials
  const goToRoute = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  const coachingItems = [
    "Personal Training",
    "Online Training",
    "Nutrition Coaching",
    "NLP & Mindset",
    "NDIS Support",
    "Client Login",
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2" onClick={() => goHomeAndScroll()}>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
            <img
              src={DFC_LOGO}
              alt="Disciplinefitnesscoach"
              className="h-full w-full object-cover"
            />
          </div>
          <span className="hidden text-sm font-semibold sm:inline-block">
            Discipline Fitness Coach
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <button
            onClick={() => goHomeAndScroll()}
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Home
          </button>

          {/* Coaching Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setCoachingDropdownOpen(true)}
            onMouseLeave={() => setCoachingDropdownOpen(false)}
          >
            <button className="flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary">
              Coaching
              <ChevronDown className="h-4 w-4" />
            </button>

            {coachingDropdownOpen && (
              <div className="absolute left-0 top-full mt-0 w-56 rounded-xl border border-border bg-popover p-2 shadow-[var(--shadow-elevated)]">
                {coachingItems.map((item) => (
                  <button
                    key={item}
                    onClick={() => handleCoachingClick(item)}
                    className="w-full rounded-lg px-4 py-2 text-left text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => goToRoute("/testimonials")}
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Testimonials
          </button>
          <button
            onClick={() => goToRoute("/blogs")}
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Blog
          </button>
          <button
            onClick={() => goHomeAndScroll("contact")}
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Contact
          </button>
        </div>

        {/* CTA Button + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <Button
            onClick={() => goHomeAndScroll("contact")}
            variant="hero"
            size="sm"
            className="hidden md:inline-flex"
          >
            Book a Free Consultation
          </Button>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-card p-4 md:hidden">
          <div className="flex flex-col gap-4">
            <button
              onClick={() => goHomeAndScroll()}
              className="text-left text-sm font-medium transition-colors hover:text-primary"
            >
              Home
            </button>

            <button
              onClick={() => { navigate("/personal-training"); setMobileMenuOpen(false); }}
              className="text-left text-sm font-medium transition-colors hover:text-primary"
            >
              Personal Training
            </button>

            <button
              onClick={() => goHomeAndScroll("coaching")}
              className="text-left text-sm font-medium transition-colors hover:text-primary"
            >
              Coaching
            </button>
            <button
              onClick={() => { navigate("/Online-Training"); setMobileMenuOpen(false); }}
              className="text-left text-sm font-medium transition-colors hover:text-primary"
            >
              Online Training
            </button>
            <button
              onClick={() => { navigate("/ndis"); setMobileMenuOpen(false); }}
              className="text-left text-sm font-medium transition-colors hover:text-primary"
            >
             NDIS Support
            </button>

            <button
              onClick={() => goToRoute("/testimonials")}
              className="text-left text-sm font-medium transition-colors hover:text-primary"
            >
              Testimonials
            </button>

            <button
              onClick={() => goToRoute("/blogs")}
              className="text-left text-sm font-medium transition-colors hover:text-primary"
            >
              Blog
            </button>

            <button
              onClick={() => goHomeAndScroll("contact")}
              className="text-left text-sm font-medium transition-colors hover:text-primary"
            >
              Contact
            </button>

            <Button
              onClick={() => goHomeAndScroll("contact")}
              variant="hero"
              size="sm"
              className="w-full"
            >
              Book a Call
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
