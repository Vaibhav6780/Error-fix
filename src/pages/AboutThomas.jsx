import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Instagram,
  Award,
  Dumbbell,
  Users,
  GraduationCap,
  Heart,
} from "lucide-react";
import { Button } from "../components/ui/Button.jsx";
import AboutThomas from "../assets/AboutThomas.avif";

const About = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "About Coach | Discipline Fitness Coach";
  }, []);

  const scrollToContact = () => {
    navigate('/', { state: { scrollTo: 'contact' } });
  };


  const sections = [
    {
      icon: Award,
      title: "The Australian Army Reserves",
      content:
        "Thomas's journey began with the Australian Army Reserves, where he developed discipline, resilience, and mental toughness that now form the foundation of his coaching philosophy.",
    },
    {
      icon: Users,
      title: "Australian Surf Lifesaving",
      content:
        "As a surf lifesaver, Thomas learned the importance of functional fitness and physical preparedness — training that serves real-world purpose.",
    },
    {
      icon: GraduationCap,
      title: "University & Hospitality",
      content:
        "Working in hospitality while studying taught Thomas adaptability, communication, and how to create personalized experiences.",
    },
    {
      icon: Heart,
      title: "Fitness, Health & Lifestyle",
      content:
        "Today, Thomas delivers a holistic approach — combining training, mindset, nutrition, and lifestyle habits for long-term transformation.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* ================= HERO ================= */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 py-20">
          <div className="grid gap-12 lg:grid-cols-2 flex justify-center items-center">
            {/* TEXT */}
            <div className="pt-6">
              <h1 className="mb-4 text-4xl font-bold md:text-5xl lg:text-6xl">
                Your <span className="text-primary">Fitness</span> Coach
              </h1>
              <p className="text-lg text-muted-foreground">
                Building strength, discipline, and lasting transformation
              </p>
            </div>

            {/* IMAGE */}
            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-md aspect-[3/4] overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-elevated)]">
                <img
                  src={AboutThomas}
                  alt="Thomas Farrell | Discipline Fitness Coach"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MAIN ================= */}
      <main className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* LEFT COLUMN */}
            <div className="space-y-6">
              {/* PROFILE */}
              <div className="rounded-2xl bg-primary p-6 text-primary-foreground shadow-[var(--shadow-elevated)]">
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary-foreground/20">
                  <Dumbbell className="h-10 w-10" />
                </div>
                <h2 className="text-2xl font-bold">Thomas Farrell</h2>
                <p className="mb-4 text-primary-foreground/80">
                  The Discipline Fitness Coach
                </p>

                <div className="mb-4 flex items-center gap-2 text-sm">
                  <Award className="h-4 w-4" />
                  <span>10+ Years Experience</span>
                </div>

                <Button
                  onClick={scrollToContact}
                  variant="outline"
                  className="w-full border-primary-foreground/50 bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                >
                  Book a Call
                </Button>
              </div>

              {/* INSTAGRAM */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-elevated)]">
                <div className="mb-3 flex items-center gap-2">
                  <Instagram className="h-5 w-5 text-primary" />
                  <span className="font-semibold">Follow the Journey</span>
                </div>
                <a
                  href="https://instagram.com/disciplinefitnesscoach"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  @disciplinefitnesscoach
                </a>
              </div>

              {/* STATS */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-elevated)]">
                <h3 className="mb-4 font-semibold">Achievements</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Clients Transformed
                    </span>
                    <span className="font-semibold text-primary">300+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Years Experience
                    </span>
                    <span className="font-semibold text-primary">10+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">NDIS Provider</span>
                    <span className="font-semibold text-primary">
                      Registered
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="lg:col-span-2">
              {/* BIO */}
              <div className="mb-10">
                <h2 className="mb-6 text-3xl font-bold">
                  Meet <span className="text-primary">Thomas Farrell</span>
                </h2>
                <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    Thomas Farrell is the founder and head coach of The Discipline
                    Fitness Coach, bringing over a decade of experience in
                    personal training, nutrition coaching, and mindset
                    development.
                  </p>
                  <p>
                    His approach focuses on discipline, functional strength, and
                    habits that transfer into real life — not quick fixes.
                  </p>
                  <p>
                    As a registered NDIS provider, Thomas ensures fitness is
                    accessible, inclusive, and life-changing for everyone.
                  </p>
                </div>
              </div>

              {/* JOURNEY */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold">The Journey</h3>

                {sections.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-elevated)]"
                  >
                    <div className="flex gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                        <item.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="mb-2 font-semibold">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {item.content}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="mt-12 rounded-2xl bg-primary p-8 text-center">
                <h3 className="mb-4 text-2xl font-bold text-primary-foreground">
                  Ready to Start Your Transformation?
                </h3>
                <p className="mb-6 text-primary-foreground/80">
                  Book a free consultation and discover how discipline changes
                  lives.
                </p>
                <Button
                  onClick={scrollToContact}
                  variant="outline"
                  className="border-primary-foreground/50 bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                >
                  Book a Call
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default About;
