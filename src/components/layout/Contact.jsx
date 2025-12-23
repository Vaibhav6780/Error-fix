
// import { useLocation } from "react-router-dom";

//   import { useState } from "react";
// import { useLocation } from "react-router-dom";
// import { Button } from "../ui/Button.jsx";
// import { useToast } from "../../hooks/usetoast.js";
// import mapplaceholder from "../../assets/mapplaceholder.jpg";

// const Contact = () => {
//   const { toast } = useToast();
//   const location = useLocation();

//   // ✅ Program source (Pricing → Contact)
//   const selectedProgram =
//     location.state?.program || "General Enquiry";

//   const [loading, setLoading] = useState(false);

//   const [formData, setFormData] = useState({
//     firstName: "",
//     email: "",
//     phone: "",
//     bestTime: "",
//     inquiry: "",
//   });

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!formData.firstName || !formData.email || !formData.phone) {
//       toast({
//         title: "Missing Information",
//         description: "Please fill in all required fields.",
//         variant: "destructive",
//       });
//       return;
//     }

//     setLoading(true);

//     try {
//       const response = await fetch("http://localhost:3001/api/contact", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           name: formData.firstName,
//           email: formData.email,
//           phone: formData.phone,
//           message: formData.inquiry,
//           bestTime: formData.bestTime,
//           programInterest: selectedProgram, // 🔥 THIS IS IMPORTANT
//         }),
//       });

//       if (!response.ok) {
//         throw new Error("Failed to send message");
//       }

//       toast({
//         title: "Request Sent ✅",
//         description: "Thomas will contact you shortly.",
//       });

//       setFormData({
//         firstName: "",
//         email: "",
//         phone: "",
//         bestTime: "",
//         inquiry: "",
//       });
//     } catch (error) {
//       toast({
//         title: "Something went wrong",
//         description: "Please try again later.",
//         variant: "destructive",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <section id="contact" className="bg-card py-20">
//       <div className="layout-wrapper px-4">
//         <h2 className="mb-12 text-center text-4xl font-bold sm:text-5xl">
//           Ready to Build Your <span className="text-primary">Discipline</span>?
//         </h2>

//         <div className="mx-auto max-w-5xl">
//           <div className="grid gap-12 lg:grid-cols-2">
//             {/* LEFT CONTENT */}
//             <div className="flex flex-col gap-4">
//               <h3 className="text-3xl font-bold">Let's Start Your Journey</h3>

//               <p className="text-lg text-muted-foreground">
//                 Book a free consultation and start your transformation.
//               </p>

//               {/* PROGRAM INDICATOR */}
//               <p className="rounded-md bg-muted px-4 py-2 text-sm">
//                 Program selected:{" "}
//                 <strong>{selectedProgram}</strong>
//               </p>

//               <a
//                 href="https://www.google.com/maps/search/?api=1&query=discipline+fitness+coach+browns+plains"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="group block overflow-hidden rounded-lg border"
//               >
//                 <img
//                   src={mapplaceholder}
//                   alt="Discipline Fitness Coach Location"
//                   className="h-48 w-full object-cover group-hover:scale-105 transition-transform"
//                 />
//               </a>
//             </div>

//             {/* FORM */}
//             <form
//               onSubmit={handleSubmit}
//               className="space-y-6 rounded-2xl border bg-background p-8 shadow"
//             >
//               <input
//                 placeholder="First Name *"
//                 value={formData.firstName}
//                 onChange={(e) =>
//                   setFormData({ ...formData, firstName: e.target.value })
//                 }
//                 className="w-full h-12 rounded-md border px-3"
//                 required
//               />

//               <input
//                 type="email"
//                 placeholder="Email *"
//                 value={formData.email}
//                 onChange={(e) =>
//                   setFormData({ ...formData, email: e.target.value })
//                 }
//                 className="w-full h-12 rounded-md border px-3"
//                 required
//               />

//               <input
//                 type="tel"
//                 placeholder="Phone *"
//                 value={formData.phone}
//                 onChange={(e) =>
//                   setFormData({ ...formData, phone: e.target.value })
//                 }
//                 className="w-full h-12 rounded-md border px-3"
//                 required
//               />

//               <textarea
//                 placeholder="Tell us about your goals"
//                 value={formData.inquiry}
//                 onChange={(e) =>
//                   setFormData({ ...formData, inquiry: e.target.value })
//                 }
//                 className="w-full min-h-[120px] rounded-md border px-3 py-2"
//               />

//               <Button
//                 type="submit"
//                 variant="hero"
//                 size="lg"
//                 className="w-full"
//                 disabled={loading}
//               >
//                 {loading ? "Sending..." : "Claim Your Free Consultation"}
//               </Button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;
// import { useState } from "react";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Button } from '../ui/Button.jsx';
import { useToast } from '../../hooks/usetoast.js';
import mapplaceholder from '../../assets/mapplaceholder.jpg'


const Contact = () => {
   const { toast } = useToast();
  const location = useLocation();

  const selectedProgram =
    location.state?.program || "General Enquiry";

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    phone: "",
    bestTime: "",
    message: "",
  });
 const handleSubmit = async (e) => {
    e.preventDefault();

   if (
  !formData.firstName ||
  !formData.email ||
  !formData.phone ||
  !formData.message
) {
  toast({
    title: "Missing Information",
    description: "Please fill in all required fields.",
    variant: "destructive",
  });
  return;
}

    setLoading(true);

    try {
      const response = await fetch("http://localhost:3001/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.firstName,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          bestTime: formData.bestTime,
          programInterest: selectedProgram, 
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      toast({
        title: "Request Sent ✅",
        description: "Thomas will contact you shortly.",
      });

      setFormData({
        firstName: "",
        email: "",
        phone: "",
        bestTime: "",
        message: "",
      });
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };


  return (
    <section id="contact" className="bg-card py-20">
      <div className="layout-wrapper px-4">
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
                  Unit/Studio number, example Example St no ,<br />
                  Browns Plains 4118, Australia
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
                <label htmlFor="message" className="mb-2 block text-sm font-medium">
                  Tell Us About Your Goals
                </label>
              
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="min-h-[120px] w-full resize-none rounded-md border border-border bg-input px-3 py-2 text-sm"
                  placeholder="What are you looking to achieve?"
                />
              </div>

              <Button
                type="submit"
                variant="hero"
                size="lg"
                className="w-full"
               disabled={loading}
              >
                {loading ? "Sending..." : "Claim Your Free Consultation"}
              
                
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}; 

export default Contact;
