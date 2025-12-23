import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button.jsx";
import VideoTestimonials from "../components/layout/VideoTestimonials.jsx";
import TestimonialCard from "../components/layout/TestimonialCard.jsx";
import {Star} from "lucide-react"
import { useEffect } from "react";
const videoTestimonials = [
  {
    videoId: "TnmOgxPVkBM",
    title: "Client Transformation Story",
  },
  {
    videoId: "fgjDntbsG9Y",
    title: "Fitness Journey Success",
  },
];

const Testimonials = () => {
  useEffect(() => {
      document.title = "Testimonials | Discipline Fitness Coach";
    }, []);
  const scrollToContact = () => {
    navigate("/", { state: { scrollTo: "contact" } });
  };
  return (
    <div >

      {/* Hero Section */}
     <section className="border-b border-border py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-6 text-4xl font-bold lg:text-5xl">
            Real <span className="text-primary">Results</span>.  
            Built on <span className="text-primary">Discipline</span>.
          </h1>

          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            No hype. No shortcuts. Just proven systems that have helped
            <span className="font-semibold text-foreground"> 300+ clients </span>
            build stronger bodies, healthier habits, and long-term confidence.
          </p>

          {/* STATS */}
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            <Stat number="300+" label="Clients Trained" />
            <Stat number="10+" label="Years Coaching Experience" />
            <Stat number="95%" label="Client Retention Rate" />
          </div>
        </div>
      </section>

      {/* Video Testimonials Section */}
      <section className="pb-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center text-3xl font-bold lg:text-4xl">
            Watch Their <span className="text-primary">Stories</span>
          </h2>
          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            {videoTestimonials.map((video, index) => (
              <VideoTestimonials key={index} {...video} />
            ))}
          </div>
        </div>
      </section>

      {/* Transformation Cards Grid */}
      {/* <section className="pb-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center text-3xl font-bold lg:text-4xl">
            Before & <span className="text-primary">After</span>
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {transformations.map((transformation, index) => (
              <TestimonialCard key={index} {...transformation} />
            ))}
          </div>
        </div>
      </section> */}

      {/* CTA Banner */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-[var(--shadow-elevated)] lg:p-16">
            <h2 className="mb-4 text-3xl font-bold lg:text-4xl">
              Ready to Write <span className="text-primary">Your Story?</span>
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-muted-foreground">
              Your transformation is waiting. Book a free consultation and let's create a plan
              that works for your life, your goals, and your schedule.
            </p>
            <Link to="/#contact">
              <Button variant="hero" size="xl">
                Start Your Transformation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      </div>
   
  );
};

function Stat({ number, label }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-elevated)]">
      <p className="text-4xl font-bold text-primary">{number}</p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
export default Testimonials;
