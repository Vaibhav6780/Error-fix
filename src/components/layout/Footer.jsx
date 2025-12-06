import { Instagram, Facebook, Youtube,Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <section className="bg-primary w-full py-16 px-6 text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-20">

        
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
            <a href="tel:0414988364" className="transition hover:text-white hover:font-bold">0414 988 364</a> <br />
            <a href="mailto:info@disciplinefitness.com.au" className="transition hover:text-white hover:font-bold">
              info@disciplinefitness.com.au
            </a>
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 pt-2">
            <a href="https://www.linkedin.com/in/disciplinefitnesscoach/" target="_blank" className="transition hover:text-white hover:font-bold">
              <Linkedin size={26} />
            </a>
            <a href="https://instagram.com/DisciplineFitnessCoach" target="_blank" className="transition hover:text-white hover:font-bold">
              <Instagram size={26} />
            </a>

            <a href="https://facebook.com/DisciplineFitnessCoach" target="_blank" className="transition hover:text-white hover:font-bold">
              <Facebook size={26} />
            </a>
            <a href="https://youtube.com/@DisciplineFitnessCoach" target="_blank" className="transition hover:text-white hover:font-bold">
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
            <li><Link to="/personal-training" className="transition hover:text-white hover:font-bold">Personal Training</Link></li>
            <li><Link to="/online-personal-training" className="transition hover:text-white hover:font-bold">Online Personal Training</Link></li>
            <li><Link to="/mindset-coaching" className="transition hover:text-white hover:font-bold">N.L.P & Mindset Coaching</Link></li>
            <li><Link to="/nutrition-coaching" className="transition hover:text-white hover:font-bold">Nutrition Coaching</Link></li>
            <li><Link to="/ndis-personal-trainer" className="transition hover:text-white hover:font-bold">NDIS Personal Trainer</Link></li>
            <li><Link to="/client-login" className="transition hover:text-white hover:font-bold">Client Login</Link></li>
            <li><Link to="/apply" className="transition hover:text-white hover:font-bold">Apply Today</Link></li>
          </ul>
        </div>

        {/* COLUMN 3 */}
        <div>
          <h3 className="text-lg font-bold mb-5 tracking-wider">
            GET TO KNOW US
          </h3>

          <ul className="space-y-3 text-sm">
            <li><Link to="/personal-training" className="transition hover:text-white hover:font-bold">Your Fitness Coach</Link></li>
            <li><Link to="/home" className="transition hover:text-white hover:font-bold">Contact Us</Link></li>
            <li><Link to="/blogs" className="transition hover:text-white hover:font-bold">Fitness News & Tips</Link></li>
            <li><Link to="/" className="transition hover:text-white hover:font-bold">Home</Link></li>
            <li><Link to="/privacy-policy" className="transition hover:text-white hover:font-bold">Privacy Policy</Link></li>
            <li><Link to="/terms&conditions" className="transition hover:text-white hover:font-bold">Terms & Conditions</Link></li>
          </ul>
        </div>

      </div>
    </section>
  );
}

export default Footer;
