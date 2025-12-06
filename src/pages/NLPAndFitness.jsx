import AboutThomas from "../assets/AboutThomass.png";

function NLPAndFitness() {
  return (
    <section
      className="
        relative w-full flex flex-col md:flex-row items-center justify-between
        py-24 bg-background overflow-hidden px-6 md:px-12
      "
    >
      {/* LEFT IMAGE */}
      <div className="relative z-10 mb-10 md:mb-0 md:mr-12">
        <img
          src={AboutThomas}
          alt="Coach Thomas"
          className="
            w-[360px] md:w-[350px] h-auto 
            rounded-3xl object-top shadow-[0_0_40px_hsl(var(--primary)/0.25)]
          "
        />
      </div>

      {/* RIGHT CONTENT BOX */}
      <div
        className="
          relative z-10 max-w-xl bg-card border border-border rounded-3xl 
          p-7 shadow-[0_0_30px_rgba(0,0,0,0.1)]
        "
      >
        <h2 className="text-4xl font-extrabold leading-tight mb-6 text-primary">
          NLP & Mindset Coaching
        </h2>

        <p className="text-base md:text-lg opacity-90 leading-relaxed">
          Explore the transformative power of NLP and Mindset Coaching with
          Thomas Farrell, your dedicated life and fitness coach. Through
          customised strategies, he empowers you to overcome mental barriers,
          unlock limiting beliefs, and achieve your personal and fitness goals.
          The Discipline Fitness Coach offers tailored programs, accountability,
          and 24/7 support to ensure your journey is both rewarding and
          effective. Let a certified life and fitness coach help you redefine
          your potential and embrace a healthier, more fulfilling lifestyle.
        </p>

        <a
          href="#"
          className="
            inline-block mt-8 px-6 py-3 rounded-xl text-primary-foreground 
            bg-primary hover:bg-primary/90 transition-all 
            shadow-lg hover:shadow-[0_0_20px_var(--shadow-glow)]
            font-semibold
          "
        >
         Learn more
        </a>
      </div>
    </section>
  );
}

export default NLPAndFitness;
