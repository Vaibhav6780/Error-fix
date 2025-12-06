import { useState } from "react";
import { Button } from '../ui/Button.jsx';
import { useToast } from '../../hooks/usetoast.js';
import mapplaceholder from '../../assets/mapplaceholder.jpg'

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    phone: "",
    bestTime: "",
    inquiry: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.firstName || !formData.email || !formData.phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Request Received!",
      description: "We'll contact you soon to schedule your free consultation.",
    });

    // Reset form
    setFormData({
      firstName: "",
      email: "",
      phone: "",
      bestTime: "",
      inquiry: "",
    });
  };

  return (
    <section id="contact" className="bg-card py-20">
      <div className="container mx-auto px-4">
        <h2 className="mb-12 text-center text-4xl font-bold sm:text-5xl">
          Ready to Build Your <span className="text-primary">Discipline</span>?
        </h2>

        <div className="mx-auto max-w-5xl">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* CTA Message with address + clickable map */}
            <div className="flex flex-col justify-start gap-4">
              <h3 className="mb-1 text-3xl font-bold">Let's Start Your Journey</h3>
              <p className="mb-2 text-lg leading-relaxed text-muted-foreground">
                Take the first step towards transforming your body, mind, and lifestyle. Book
                your free consultation and discover how our holistic coaching approach can help
                you achieve lasting results.
              </p>
              
              {/* Address block */}
              <div className="mb-4 rounded-lg border border-border bg-muted p-4">
                <h4 className="text-sm font-semibold">Location (Personal Training)</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Thomas Farrell — Discipline Fitness Coach<br />
                  Unit/Studio number, 123 Example St,<br />
                  Browns Plains QLD 4118, Australia
                </p>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=discipline+fitness+coach+browns+plains"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                  Open in Google Maps
                </a>
              </div>

              {/* Clickable map image (opens Google Maps in new tab) */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=discipline+fitness+coach+browns+plains"
                target="_blank"
                rel="noreferrer"
                className="group block w-full overflow-hidden rounded-lg border border-border"
                aria-label="Open location in Google Maps"
              >
                <img
                  src={mapplaceholder}
                  alt="Map showing Discipline Fitness Coach location in Browns Plains"
                  className="h-48 w-full object-cover transition-transform group-hover:scale-105"
                  loading="lazy"
                />
              </a>


            </div>


            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-6 rounded-2xl border border-border bg-background p-8 shadow-[var(--shadow-elevated)]"
            >
              <div>
                <label htmlFor="firstName" className="mb-2 block text-sm font-medium">
                  First Name *
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="h-12 w-full rounded-md border border-border bg-input px-3 text-sm"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium">
                  Email *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="h-12 w-full rounded-md border border-border bg-input px-3 text-sm"
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-medium">
                  Phone *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="h-12 w-full rounded-md border border-border bg-input px-3 text-sm"
                  required
                />
              </div>

              <div>
                <label htmlFor="bestTime" className="mb-2 block text-sm font-medium">
                  Best Time for Contact
                </label>
                <select
                  id="bestTime"
                  name="bestTime"
                  value={formData.bestTime}
                  onChange={(e) => setFormData({ ...formData, bestTime: e.target.value })}
                  className="h-12 w-full rounded-md border border-border bg-input px-3 text-sm"
                >
                  <option value="">Select a time</option>
                  <option value="morning">Morning (6am - 12pm)</option>
                  <option value="afternoon">Afternoon (12pm - 5pm)</option>
                  <option value="evening">Evening (5pm - 9pm)</option>
                </select>
              </div>

              <div>
                <label htmlFor="inquiry" className="mb-2 block text-sm font-medium">
                  Tell Us About Your Goals
                </label>
                <textarea
                  id="inquiry"
                  name="inquiry"
                  value={formData.inquiry}
                  onChange={(e) => setFormData({ ...formData, inquiry: e.target.value })}
                  className="min-h-[120px] w-full resize-none rounded-md border border-border bg-input px-3 py-2 text-sm"
                  placeholder="What are you looking to achieve?"
                />
              </div>

              <Button type="submit" variant="hero" size="lg" className="w-full">
                Claim Your Free Consultation
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
