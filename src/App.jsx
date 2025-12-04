import React, { Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";


const Home = React.lazy(() => import('./pages/Home.jsx'));
const PersonalTraining = React.lazy(() => import("./pages/PersonalTraining.jsx"));
const Testimonials= React.lazy(() => import("./pages/Testimonials.jsx"));
const Blog= React.lazy(() => import("./pages/Blog.jsx"));
function LayoutShell() {
  return (
    <>
      <Navbar />
      <main>
        {/* child routes will render here */}
        <Outlet />
      </main>
      
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.VITE_BASENAME || "/"}>
      <Suspense
        fallback={<div className="min-h-[60vh] flex items-center justify-center">Loading…</div>}
      >
        <Routes>
          {/* LayoutShell provides Navbar + Footer and an Outlet for pages */}
          <Route path="/" element={<LayoutShell />}>
            {/* index = root "/" shows the landing composed of HeroReal + About + Blogs */}
            <Route index element={<Home />} />

            {/* /personal-training shows AboutCoach + PricingSection */}
            <Route path="personal-training" element={<PersonalTraining />} />
            <Route path="Testimonials" element={<Testimonials />} />
            <Route path="blogs" element={<Blog />} />

            
            {/* fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

