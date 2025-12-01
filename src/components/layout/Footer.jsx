import { Instagram, Facebook, Youtube } from "lucide-react";

function Footer() {
  return (
    <section className="bg-primary w-full py-16 px-6 text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-20">

        {/* COLUMN 1 */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold tracking-wider">
            THE DISCIPLINE FITNESS COACH ©
          </h3>

          <p className="text-sm leading-relaxed opacity-90">
            The Discipline Fitness Coach is an independently owned business and is
            not associated, affiliated, or endorsed with any business in Australia
            or worldwide.
            <br /><br />
            All trademarks are copyrighted and associated with their respective businesses.
          </p>

          <p className="text-sm leading-relaxed opacity-90 pt-2">
            Browns Plains, Queensland 4118, Australia <br />
            <a href="tel:0414988364" className="hover:text-black transition">0414 988 364</a> <br />
            <a href="mailto:info@disciplinefitness.com.au" className="hover:text-black transition">
              info@disciplinefitness.com.au
            </a>
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 pt-2">
            <a href="https://instagram.com/DisciplineFitnessCoach" target="_blank" className="hover:text-black transition">
              <Instagram size={26} />
            </a>
            <a href="https://facebook.com/DisciplineFitnessCoach" target="_blank" className="hover:text-black transition">
              <Facebook size={26} />
            </a>
            <a href="https://youtube.com/@DisciplineFitnessCoach" target="_blank" className="hover:text-black transition">
              <Youtube size={26} />
            </a>
          </div>
        </div>

        {/* COLUMN 2 */}
        <div>
          <h3 className="text-lg font-bold mb-5 tracking-wider">
            GET FIGHTING FIT
          </h3>

          <ul className="space-y-3 text-sm">
            {[
              "Personal Training",
              "Online Personal Training",
              "N.L.P & Mindset Coaching",
              "Nutrition Coaching",
              "NDIS Personal Trainer",
              "Client Login",
              "Apply Today",
            ].map((item, i) => (
              <li key={i}>
                <a href="#" className="hover:text-black transition">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* COLUMN 3 */}
        <div>
          <h3 className="text-lg font-bold mb-5 tracking-wider">
            GET TO KNOW US
          </h3>

          <ul className="space-y-3 text-sm">
            {[
              "Your Fitness Coach",
              "Contact Us",
              "Fitness News & Tips",
              "Home",
              "Privacy Policy",
              "Terms & Conditions",
            ].map((item, i) => (
              <li key={i}>
                <a href="#" className="hover:text-black transition">{item}</a>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}

export default Footer;
