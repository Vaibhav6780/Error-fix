import { useEffect, useState } from "react";

export default function ClientLogin() {
  const [scriptLoaded, setScriptLoaded] = useState(false);

  const PTMINDER_SCRIPT_URL =
    "https://ptminder.com/website/extform/?guid=mJ2YsajlytrXyM8=&st[]=sign_up&st[]=forgot_password&st[]=keep_logged";

  useEffect(() => {
    const existing = document.querySelector(
      `script[src="${PTMINDER_SCRIPT_URL}"]`
    );

    if (existing) {
      setScriptLoaded(true);
      return;
    }

    const script = document.createElement("script");
    script.src = PTMINDER_SCRIPT_URL;
    script.async = true;
    script.onload = () => setScriptLoaded(true);
    document.head.appendChild(script);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      {/* Card */}
      <div className="w-full max-w-md rounded-3xl bg-card/80 backdrop-blur-xl border border-border shadow-[var(--shadow-elevated)] p-8">
        
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/15">
            🔐
          </div>
          <h1 className="text-3xl font-heading text-foreground">
            Client Login
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Access your PTminder portal
          </p>
        </div>

        {/* Form */}
        <div className="ptminder-wrapper">
          <div id="ptminder-client-login" />
        </div>

        {!scriptLoaded && (
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Loading secure login…
          </p>
        )}
      </div>
    </div>
  );
}
