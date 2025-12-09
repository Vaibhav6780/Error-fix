import React, { useEffect, useState } from "react";

export default function ClientLogin() {
  const [scriptLoaded, setScriptLoaded] = useState(false);

  const PTMINDER_SCRIPT_URL =
    "https://ptminder.com/website/extform/?guid=mJ2YsajlytrXyM8=&st[]=sign_up&st[]=forgot_password&st[]=keep_logged";

  useEffect(() => {
    // Check if script already exists
    const existing = document.querySelector(`script[src="${PTMINDER_SCRIPT_URL}"]`);

    if (existing) {
      existing.addEventListener("load", () => setScriptLoaded(true), { once: true });
      return;
    }

    // Create new script tag
    const s = document.createElement("script");
    s.type = "text/javascript";
    s.src = PTMINDER_SCRIPT_URL;
    s.async = true;

    s.onload = () => {
      setScriptLoaded(true);
      console.log("PTminder script loaded");
    };

    s.onerror = () => {
      console.error("Failed to load PTminder script");
    };

    document.head.appendChild(s);
  }, []);

  useEffect(() => {
    if (!scriptLoaded) return;

    setTimeout(() => {
      const container = document.getElementById("ptminder-client-login");
      if (!container || container.children.length === 0) {
        console.warn("PTminder script loaded but form not rendered yet.");
      } else {
        console.log("PTminder rendered successfully.");
      }
    }, 600);
  }, [scriptLoaded]);

  return (
    <div className="min-h-screen bg-background py-20 " >
      <div className="container mx-auto px-4 ">
        <h1 className="mb-6 text-3xl font-bold">Client Login</h1>

        <p className="mb-4 text-muted-foreground">
          Use the login form below to access your PTminder portal:
        </p>

        {/* PTminder injects login here */}
        <div id="ptminder-client-login"></div>
         
      </div>
    </div>
  );
}
