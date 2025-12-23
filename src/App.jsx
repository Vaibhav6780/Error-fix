import React, { Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import ScrollToTop from "./components/ui/ScrollToTop.jsx";


const Home = React.lazy(() => import('./pages/Home.jsx'));
const PersonalTraining = React.lazy(() => import("./pages/PersonalTraining.jsx"));
const Testimonials = React.lazy(() => import("./pages/Testimonials.jsx"));
const Blog = React.lazy(() => import("./pages/Blog.jsx"));
const Privacypolicy = React.lazy(() => import("./pages/Privacypolicy.jsx"));
const TermsAndConditions = React.lazy(() => import("./pages/TermsAndConditions.jsx"));
const NLPAndFitness = React.lazy(() => import("./pages/NLPAndFitness.jsx"));
const OnlineTraining = React.lazy(() => import("./pages/OnlineTraining.jsx"));
const ClientLogin = React.lazy(() => import("./pages/ClientLogin.jsx"));
const AboutThomas = React.lazy(() => import("./pages/AboutThomas.jsx"));
const NutritionCoaching = React.lazy(() => import("./pages/NutritionCoaching.jsx"));
const NDIS = React.lazy(() => import("./pages/NDIS.jsx"));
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
    <BrowserRouter basename={import.meta.env.VITE_BASENAME || "/"}>
      <ScrollToTop />
      <Suspense>
        <Routes>
          {/* LayoutShell provides Navbar + Footer and an Outlet for pages */}
          <Route path="/" element={<LayoutShell />}>
            {/* index = root "/" shows the landing composed of HeroReal + About + Blogs */}
            <Route index element={<Home />} />

            {/* /personal-training shows AboutCoach + PricingSection */}
            <Route path="personal-training" element={<PersonalTraining />} />
            <Route path="Testimonials" element={<Testimonials />} />
            <Route path="blogs11" element={<Blog />} />
            <Route path="privacy-policy" element={<Privacypolicy />} />
            <Route path="terms-conditions" element={<TermsAndConditions />} />
            <Route path="nlp-fitness" element={<NLPAndFitness />} />
            <Route path="online-training" element={<OnlineTraining />} />
            <Route path="nutrition-coaching" element={<NutritionCoaching />} />
            <Route path="ndis" element={<NDIS />} />
            <Route path="client-login" element={<ClientLogin />} />
            <Route path="about" element={<AboutThomas />} />
            {/* <Route path="/blogs" element={<BlogList />} />
            <Route path="/blog/:slug" element={<BlogPost />} /> */}

            {/* fallback  if not found*/}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}


