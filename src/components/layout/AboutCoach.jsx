import AboutThomas from "../../assets/AboutThomass.png";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

function AboutCoach() {
  return (
    <section
      className="
        relative w-full flex flex-col md:flex-row items-center justify-between
        py-24 bg-background overflow-hidden px-6 md:px-12
      "
    >

      {/* LEFT CONTENT */}
      <div className="relative z-10 text-foreground max-w-xl">
        <h1 className="text-5xl font-extrabold leading-tight mb-6">
          Are you ready to{" "}
          <span className="text-primary">
            revolutionise
          </span>{" "}
          your fitness journey?
        </h1>

        <p className="text-lg opacity-80 leading-relaxed mb-5">
          As Brisbane South's premier personal trainer and a certified Master
          Trainer, I combine military discipline with over a decade of fitness
          expertise. I specialise in transforming lives through science-backed,
          personalised fitness coaching.
        </p>

        <p className="text-lg opacity-80 leading-relaxed mb-5">
          Based at Anytime Fitness Browns Plains, I deliver custom-designed
          training programs that blend dynamic exercises, boxing, and
          functional movement patterns.
        </p>

        <p className="text-lg opacity-80 leading-relaxed mb-8">
          Whether you want to lose weight, build muscle, or improve your
          fitness, my proven methodology ensures sustainable results.
        </p>

        {/* Social links */}
        <div className="flex items-center gap-6 mt-6">
          <a
            href="#"
            className="flex items-center gap-2 text-foreground/80 hover:text-primary transition"
          >
            <Facebook className="w-5 h-5" /> Facebook
          </a>

          <a
            href="#"
            className="flex items-center gap-2 text-foreground/80 hover:text-primary transition"
          >
            <Twitter className="w-5 h-5" /> X
          </a>

          <a
            href="#"
            className="flex items-center gap-2 text-foreground/80 hover:text-primary transition"
          >
            <Linkedin className="w-5 h-5" /> LinkedIn
          </a>

          <a
            href="#"
            className="flex items-center gap-2 text-foreground/80 hover:text-primary transition"
          >
            <Instagram className="w-5 h-5" /> Instagram
          </a>
        </div>

        {/* About Me Button */}
        <a
          href="#"
          className="
            inline-block mt-10 px-6 py-3 rounded-xl text-primary-foreground 
            bg-primary hover:bg-primary/90 shadow-lg hover:shadow-[0_0_20px_var(--shadow-glow)] 
            transition-all font-semibold
          "
        >
          About Me
        </a>
      </div>

      {/* RIGHT IMAGE  */}
      <div className="relative z-10 mt-10 md:mt-0 md:ml-16 -translate-y-8">
        <img
          src={AboutThomas}
          alt="coach"
          className="
            w-[360px] md:w-[420px] h-auto 
            rounded-3xl object-cover shadow-[0_0_40px_hsl(var(--primary)/0.25)]
          "
        />
      </div>

    </section>
  );
}

export default AboutCoach;
