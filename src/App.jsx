// src/App.jsx (diagnostic safe-lazy version)
import React, { Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";

/**
 * safeLazy(importFn, name)
 * - attempts to import a module
 * - returns the first export that looks like a React component (function or class)
 * - if nothing usable is found, throws a clear error so ErrorBoundary can show it
 */
function safeLazy(importFn, name = "module") {
  return React.lazy(() =>
    importFn().then((mod) => {
      // prefer default
      if (mod && (typeof mod.default === "function" || typeof mod.default === "object")) {
        return { default: mod.default };
      }
      // fall back to any named export that is a function/class (component)
      for (const key of Object.keys(mod)) {
        if (typeof mod[key] === "function" || typeof mod[key] === "object") {
          return { default: mod[key] };
        }
      }
      // nothing usable: throw with helpful message
      throw new Error(
        `safeLazy: no React component export found in "${name}". Available exports: ${Object.keys(mod).join(
          ", "
        ) || "<none>"}`
      );
    })
  );
}

// Use safeLazy for your pages
const Home = safeLazy(() => import("./Pages/Home.jsx"), "pages/Home.jsx");
const PersonalTraining = safeLazy(() => import("./Pages/PersonalTraining.jsx"), "pages/PersonalTraining.jsx");

// Minimal ErrorBoundary to display thrown errors clearly
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    // also log it to console
    console.error("ErrorBoundary caught:", error, info);
  }
  render() {
    if (this.state.hasError) {
      const err = this.state.error;
      return (
        <div className="min-h-screen flex items-center justify-center p-6">
          <div className="max-w-2xl bg-card p-6 rounded-lg border border-border">
            <h2 className="text-xl font-bold mb-2 text-destructive">Rendering error</h2>
            <p className="mb-2 text-sm text-muted-foreground">
              A component failed to load or render. See message below.
            </p>
            <pre className="whitespace-pre-wrap text-sm text-muted-foreground">{String(err?.message || err)}</pre>
            <div className="mt-4">
              <a href="/" className="underline">Go to home</a>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function LayoutShell() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<div className="min-h-[40vh] flex items-center justify-center">Loading…</div>}>
        <BrowserRouter basename={import.meta.env.VITE_BASENAME || "/"}>
          <Routes>
            <Route path="/" element={<LayoutShell />}>
              <Route index element={<Home />} />
              <Route path="personal-training" element={<PersonalTraining />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </Suspense>
    </ErrorBoundary>
  );
}
