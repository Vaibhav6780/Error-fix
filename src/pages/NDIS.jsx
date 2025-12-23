import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Heart,
  Shield,
  Users,
  FileText,
  ChevronDown,
  ChevronUp,
  Phone,
  Mail,
  CheckCircle,
} from "lucide-react";
import { Button } from "../components/ui/Button.jsx";
import Contact from '../components/layout/Contact.jsx'


import HeroImg from "../assets/DFC_LOGO.avif";
import SmallTile1 from "../assets/DFC_LOGO.avif";
import SmallTile2 from "../assets/DFC_LOGO.avif";
import SmallTile3 from "../assets/DFC_LOGO.avif";
import Success1 from "../assets/DFC_LOGO.avif";
import Success2 from "../assets/DFC_LOGO.avif";
import Success3 from "../assets/DFC_LOGO.avif";
import LargeFeature from "../assets/DFC_LOGO.avif";

const NDIS = () => {
  const navigate=useNavigate();
  useEffect(() => {
    document.title = "NDIS Personal Training | Discipline Fitness Coach";
  }, []);
const scrollToContact = () => {
    navigate("/", { state: { scrollTo: "contact" } });
  };
  const [openFaq, setOpenFaq] = useState(null);

  const services = [
    {
      icon: Users,
      title: "Capacity Building",
      description:
        "Improve your physical capacity, coordination, and functional movement through tailored exercise programs.",
    },
    {
      icon: Heart,
      title: "Health & Wellbeing",
      description:
        "Enhance your overall health, manage weight, and improve energy levels with sustainable fitness habits.",
    },
    {
      icon: Shield,
      title: "Independence Support",
      description:
        "Build the strength and confidence to perform daily activities more independently.",
    },
  ];

  const managementTypes = [
    {
      title: "Plan-Managed",
      description:
        "Your plan manager handles all invoicing and payments. We submit invoices directly to your plan manager.",
    },
    {
      title: "Self-Managed",
      description:
        "You manage your own funding. We provide detailed invoices for you to claim reimbursement from the NDIA.",
    },
    {
      title: "NDIA-Managed",
      description:
        "The NDIA manages your funding. We are a registered provider and can invoice the NDIA directly.",
    },
  ];

  const faqs = [
    {
      question: "What NDIS categories can cover personal training?",
      answer:
        "Personal training typically falls under 'Improved Health and Wellbeing' or 'Increased Capacity for Social and Community Participation' within the Capacity Building budget. We recommend discussing with your support coordinator or plan manager to confirm eligibility.",
    },
    {
      question: "Do I need a referral to access your services?",
      answer:
        "No formal medical referral is required, but you'll need to have personal training or exercise physiology support included in your NDIS plan. We recommend discussing this with your support coordinator during your plan review.",
    },
    {
      question: "What does a typical session look like?",
      answer:
        "Sessions are tailored to your abilities and goals. They may include mobility work, strength training, cardiovascular exercise, and functional movements—all adapted to your needs and any physical limitations.",
    },
    {
      question: "Can you train me at home or in a gym?",
      answer:
        "Yes! We offer both in-home training and gym-based sessions. We can work with your preferences and any accessibility requirements you may have.",
    },
    {
      question: "How do I get started?",
      answer:
        "Contact us for a free initial consultation. We'll discuss your goals, review your NDIS plan, and create a Service Agreement before beginning training.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <section className="border-b border-border py-8">
        <div className="   layout-wrapper ">
          <div className="grid items-start gap-8 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm text-primary">
                <Shield className="h-4 w-4" />
                Registered NDIS Provider
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
                NDIS <span className="text-primary">Personal Training</span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-xl">
                Empowering NDIS participants to build strength, confidence, and independence through tailored fitness programs delivered by qualified professionals.
              </p>

              <div className="flex gap-4 mt-4">
                <Button onClick={scrollToContact} variant="hero">Contact for NDIS</Button>
                <Link to="/privacy-policy" className="inline-flex items-center rounded-md px-4 py-2 border border-border text-sm hover:bg-muted-foreground/5">
                  Privacy & T&C
                </Link>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden">
              <img
                src={HeroImg}
                alt="NDIS personal training example"
                className="w-full h-72 object-cover object-[50%_20%]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2-column intro + small image tiles (screenshot shows a paragraph + two small stacked images on right) */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 lg:grid-cols-3 items-center">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-foreground mb-3">Achieve your Fitness and movement goals</h2>
              <p className="text-muted-foreground mb-4 max-w-prose">
                The Discipline Fitness Coach works to connect with people living with disability to achieve their fitness and movement goals. Our sessions are tailored to each participant's needs, focusing on functional movement, strength, and confidence.
              </p>
              <Button onClick={scrollToContact} variant="outline">Call now</Button>
            </div>

            <div className="space-y-4">
              <img src={SmallTile1} alt="training 1" className="w-full h-40 object-cover rounded-lg shadow" loading="lazy" />
              <img src={SmallTile2} alt="training 2" className="w-full h-40 object-cover rounded-lg shadow" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      
      

      {/* OUR SUCCESS STORIES billboard (red) */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="rounded-2xl bg-gradient-to-r from-red-600 to-red-500 text-white p-12 text-center">
            <h3 className="text-3xl font-bold">OUR SUCCESS STORIES</h3>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="h-40 rounded-lg bg-red-500 shadow" style={{ minHeight: 160 }}>
              <img src={Success1} alt="success 1" className="w-full h-full object-cover rounded-lg"  />
            </div>
            <div className="h-40 rounded-lg bg-red-500 shadow" style={{ minHeight: 160 }}>
              <img src={Success2} alt="success 2" className="w-full h-full object-cover rounded-lg" loading="lazy" />
            </div>
            <div className="h-40 rounded-lg bg-red-500 shadow" style={{ minHeight: 160 }}>
              <img src={Success3} alt="success 3" className="w-full h-full object-cover rounded-lg" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Centered testimonial black band */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="rounded-lg bg-black text-white p-8 text-center">
            <blockquote className="text-lg italic">
              "My son loves and smashes his sessions with The Discipline Fitness Coach. We can't wait to have another one."
            </blockquote>
          </div>
        </div>
      </section>

      {/* Large image + descriptive section with paragraph + small CTA (matches screenshot below testimonial) */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <img src={LargeFeature} alt="Coach working with participant" className="w-full h-80 object-cover rounded-2xl shadow" loading="lazy" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-3">The Discipline Fitness Coach creates Fitness and movement programs for participants in the NDIS.</h3>
              <p className="text-muted-foreground mb-4">
                Discover how a dedicated NDIS personal trainer can help you achieve your fitness goals in Browns Plains. Our programs are tailored to each individual's needs and aims to improve confidence and physical strength.
              </p>
              <Button onClick={scrollToContact} variant="hero">Call now</Button>
            </div>
          </div>
        </div>
        <section className="border-t border-border bg-card/50 py-16">
                <div className=" layout-wrapper">
                  <h2 className="mb-8 text-center text-3xl font-bold text-foreground">
                    Frequently Asked <span className="text-primary">Questions</span>
                  </h2>
                  <div className="space-y-4">
                    {faqs.map((faq, index) => (
                      <div key={index} className="rounded-2xl border border-border bg-card shadow-[var(--shadow-elevated)]">
                        <button
                          onClick={() => setOpenFaq(openFaq === index ? null : index)}
                          className="flex w-full items-center justify-between p-4 text-left"
                          aria-expanded={openFaq === index}
                        >
                          <span className="font-semibold text-foreground">{faq.question}</span>
                          {openFaq === index ? <ChevronUp className="h-5 w-5 text-primary" /> : <ChevronDown className="h-5 w-5 text-muted-foreground" />}
                        </button>
                        {openFaq === index && (
                          <div className="border-t border-border px-4 py-3">
                            <p className="text-sm text-muted-foreground">{faq.answer}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </section>
      </section>
 
    </div>
  );
};

export default NDIS;
