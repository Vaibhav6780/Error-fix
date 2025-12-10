// AboutCoach.jsx
import AboutThomas from "../../assets/AboutThomass.png";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

function AboutCoach() {
  return (
    <section
      id="about-coach"
      className="bg-background py-20"
      aria-labelledby="about-coach-heading"
    >
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-10 md:grid-cols-2">
          {/* LEFT: Text content */}
          <div className="order-2 md:order-1">
            <h2
              id="about-coach-heading"
              className="text-4xl md:text-5xl font-extrabold leading-tight mb-6 text-foreground"
            >
              About your Coach
            </h2>

            <p className="text-lg text-foreground/90 leading-relaxed mb-4">
              As Brisbane South's premier personal trainer and a certified Master
              Trainer, I combine military discipline with over a decade of
              fitness expertise. I specialise in transforming lives through
              science-backed, personalised fitness coaching.
            </p>

            <p className="text-lg text-foreground/90 leading-relaxed mb-4">
              Based at Anytime Fitness Browns Plains, I deliver custom-designed
              training programs that blend dynamic exercises, boxing, and
              functional movement patterns.
            </p>

            <p className="text-lg text-foreground/90 leading-relaxed mb-6">
              Whether you want to lose weight, build muscle, or improve your
              fitness, my proven methodology ensures sustainable results.
            </p>

            {/* Social links */}
            <div className="flex flex-wrap items-center gap-4 mt-4">
              <a
                href="#"
                className="flex items-center gap-2 text-foreground/80 hover:text-primary transition"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" /> <span className="sr-only">Facebook</span>
                <span className="hidden sm:inline">Facebook</span>
              </a>

              <a
                href="#"
                className="flex items-center gap-2 text-foreground/80 hover:text-primary transition"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" /> <span className="sr-only">Twitter</span>
                <span className="hidden sm:inline">X</span>
              </a>

              <a
                href="#"
                className="flex items-center gap-2 text-foreground/80 hover:text-primary transition"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" /> <span className="sr-only">LinkedIn</span>
                <span className="hidden sm:inline">LinkedIn</span>
              </a>

              <a
                href="#"
                className="flex items-center gap-2 text-foreground/80 hover:text-primary transition"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" /> <span className="sr-only">Instagram</span>
                <span className="hidden sm:inline">Instagram</span>
              </a>
            </div>

            {/* CTA */}
            <div className="mt-8">
              <a
                href="#"
                className="inline-block rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow transition hover:bg-primary/90"
                aria-label="About Me"
              >
                About Me
              </a>
            </div>
          </div>

          {/* RIGHT: Image */}
          <div className="order-1 md:order-2 flex justify-center md:justify-end">
            <div className="w-[320px] sm:w-[360px] md:w-[420px] lg:w-[480px]">
              <img
                src={AboutThomas}
                alt="Thomas Farrell — Discipline Fitness Coach"
                loading="lazy"
                className="w-full h-auto rounded-3xl object-cover shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutCoach;
