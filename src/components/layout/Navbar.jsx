import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from '../ui/Button.jsx';
import DFC_LOGO from '../../assets/DFC_LOGO.avif';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [coachingDropdownOpen, setCoachingDropdownOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  // smooth scroll offset (accounts for sticky header)
  const scrollToIdWithOffset = (id, extraOffset = 8) => {
    const el = document.getElementById(id);
    if (!el) return;
    const navbar = document.querySelector("header");
    const offset = (navbar?.offsetHeight || 80) + extraOffset;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  // navigate to home if needed then scroll (handles both cases)
  const goHomeAndScroll = (idToScroll) => {
    const doScroll = () => {
      if (idToScroll) scrollToIdWithOffset(idToScroll);
      else window.scrollTo({ top: 0, behavior: "smooth" });
    };

    if (isHome) {
      doScroll();
    } else {
      navigate("/");
      // small delay for component mount before scrolling
      setTimeout(doScroll, 161);
    }
    setMobileMenuOpen(false);
  };

  const coachingItems = [
    { name: "Personal Training", path: "/personal-training" },
    { name: "Online Training", path: "/online-training" },
    { name: "Nutrition Coaching", path: "/nutrition-coaching" },
    { name: "NLP & Mindset", path: "/nlp-fitness" },
    { name: "NDIS Support", path: "/ndis" },
    { name: "Client Login", path: "/client-login" },
  ];

  // handle dropdown click (some items are full routes)
  const handleCoachingClick = (item) => {
    if (!item || !item.path) return;
    // If the path is an anchor on home (we use / for home anchors), handle specially:
    const homeAnchors = ["/#coaching", "#coaching", "/"];
    // for our usage, treat personal-training, online-training, nutrition etc as full routes
    navigate(item.path);
    setCoachingDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  // close dropdown on route change (nice UX)
  useEffect(() => {
    setCoachingDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2" onClick={() => goHomeAndScroll()}>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
            <img src={DFC_LOGO} alt="Discipline Fitness Coach" className="h-full w-full object-cover" />
          </div>
          <span className="hidden text-sm font-semibold sm:inline-block">Discipline Fitness Coach</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-8 md:flex">
          <button onClick={() => goHomeAndScroll()} className="text-sm font-medium transition-colors hover:text-primary">Home</button>

          {/* Coaching Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setCoachingDropdownOpen(true)}
            onMouseLeave={() => setCoachingDropdownOpen(false)}
          >
            <button className="flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary" aria-haspopup="true" aria-expanded={coachingDropdownOpen}>
              Coaching
              <ChevronDown className="h-4 w-4" />
            </button>

            {coachingDropdownOpen && (
              <div className="absolute left-0 top-full mt-0 w-56 rounded-xl border border-border bg-popover p-2 shadow-[var(--shadow-elevated)]">
                {coachingItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => handleCoachingClick(item)}
                    className="w-full rounded-lg px-4 py-2 text-left text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link to="/testimonials" className="text-sm font-medium transition-colors hover:text-primary">Testimonials</Link>
          <Link to="/blogs" className="text-sm font-medium transition-colors hover:text-primary">Blog</Link>
          <Link to="/about" className="text-sm font-medium transition-colors hover:text-primary">About</Link>
        </div>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-4">
          <Button onClick={() => goHomeAndScroll("contact")} variant="hero" size="sm" className="hidden md:inline-flex">
            Book a Free Call
          </Button>

          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-card p-4 md:hidden">
          <div className="flex flex-col gap-4">
            <button onClick={() => goHomeAndScroll()} className="text-left text-sm font-medium transition-colors hover:text-primary">Home</button>

            <div className="border-t border-border pt-3">
              <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">Coaching</p>
              {coachingItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleCoachingClick(item)}
                  className="block w-full py-2 text-left text-sm transition-colors hover:text-primary"
                >
                  {item.name}
                </button>
              ))}
            </div>

            <Link to="/blogs" onClick={() => setMobileMenuOpen(false)} className="text-left text-sm font-medium transition-colors hover:text-primary">Blog</Link>
            <Link to="/testimonials" onClick={() => setMobileMenuOpen(false)} className="text-left text-sm font-medium transition-colors hover:text-primary">Testimonials</Link>
            <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="text-left text-sm font-medium transition-colors hover:text-primary">About</Link>

            <button onClick={() => goHomeAndScroll("contact")} className="text-left text-sm font-medium transition-colors hover:text-primary">Contact</button>

            <Button onClick={() => goHomeAndScroll("contact")} variant="hero" size="sm" className="w-full">Book a Call</Button>
          </div>
        </div>
      )}
    </header>
  );
}
