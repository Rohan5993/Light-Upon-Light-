import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import HomePage from "./pages/HomePage";

const ProgramsPage = lazy(() => import("./pages/ProgramsPage"));
const ProgramDetailPage = lazy(() => import("./pages/ProgramDetailPage"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const BlogDetailPage = lazy(() => import("./pages/BlogDetailPage"));
const DonatePage = lazy(() => import("./pages/DonatePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const FounderPage = lazy(() => import("./pages/FounderPage"));
const VolunteerPage = lazy(() => import("./pages/VolunteerPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const AppointmentPage = lazy(() => import("./pages/AppointmentPage"));
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicyPage"));
const TermsPage = lazy(() => import("./pages/TermsPage"));
const AdminPage = lazy(() => import("./pages/AdminPage"));

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, "");

function RouteFallback() {
  return (
    <div className="min-h-[40vh] flex items-center justify-center text-slate-500 font-medium bg-white" role="status">
      Loading…
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    const toTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    toTop();
    // Lazy routes paint after this effect; scroll again once layout is ready.
    const frame = window.requestAnimationFrame(toTop);
    const timer = window.setTimeout(toTop, 0);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}

function BootHeroCleanup() {
  const { pathname } = useLocation();

  useEffect(() => {
    const boot = document.getElementById("boot-hero");
    if (!boot) return;
    if (pathname !== "/") {
      boot.remove();
      return;
    }
    // Keep the pre-React LCP image long enough for mobile Lighthouse, then hand off.
    const timer = window.setTimeout(() => boot.remove(), 2800);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router basename={routerBasename || undefined}>
      <ScrollToTop />
      <BootHeroCleanup />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/programs/:id" element={<ProgramDetailPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:id" element={<BlogDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about/ronahi-zebari" element={<FounderPage />} />
          <Route path="/volunteer" element={<VolunteerPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/contact/appointment" element={<AppointmentPage />} />
          <Route path="/donate" element={<DonatePage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/admin/*" element={<AdminPage />} />
        </Routes>
      </Suspense>
    </Router>
  );
}
