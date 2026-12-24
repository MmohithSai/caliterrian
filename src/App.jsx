import { useEffect, useState, lazy, Suspense } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HelmetProvider } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import ChatBot from "@/components/ChatBot";
import ErrorBoundary from "@/components/ErrorBoundary";
import ClickSpark from "@/components/reactbits/ClickSpark";
import { trackBookTrial } from "@/lib/analytics";
import { scrollToEl, scrollToTop, useSmoothScroll } from "@/lib/smoothScroll";

// Each public page is code-split into its own chunk so the initial load only
// ships the shell + the landing route, not every page at once.
const Home = lazy(() => import("@/pages/Home"));
const Programs = lazy(() => import("@/pages/Programs"));
const Coaches = lazy(() => import("@/pages/Coaches"));
const Transformations = lazy(() => import("@/pages/Transformations"));
const Blog = lazy(() => import("@/pages/Blog"));
const BlogPost = lazy(() => import("@/pages/BlogPost"));
const Gallery = lazy(() => import("@/pages/Gallery"));
const Contact = lazy(() => import("@/pages/Contact"));
const Pricing = lazy(() => import("@/pages/Pricing"));
const Privacy = lazy(() => import("@/pages/Privacy"));
const NotFound = lazy(() => import("@/pages/NotFound"));

// Nobody needs the booking modal until the first "Book Trial" click.
const TrialBookingModal = lazy(() => import("@/components/TrialBookingModal"));

// Shown while a route chunk loads — a quiet brand-colored screen, no flash.
const PageSkeleton = () => <div className="min-h-screen bg-obsidian" />;

function AppContent({ bookingOpen, setBookingOpen }) {
  const location = useLocation();
  const reduce = useReducedMotion();
  useSmoothScroll();

  // Whole-page crossfade on every route change. Reduced motion → opacity only.
  const pageMotion = reduce
    ? { initial: { opacity: 0, y: 0 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 0 } }
    : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -8 } };

  // Deep links like /programs#kids-calisthenics (footer, blog posts) must land
  // on the section. The target only exists once the old page has faded out and
  // the new (lazy) page has mounted.
  // ponytail: polls for up to 2s; swap for a per-page ready signal if a route ever loads slower.
  useEffect(() => {
    if (!location.hash) return;
    let tries = 0;
    const id = setInterval(() => {
      const el = document.querySelector(location.hash);
      if (el) scrollToEl(el);
      if (el || ++tries > 20) clearInterval(id);
    }, 100);
    return () => clearInterval(id);
  }, [location.pathname, location.hash]);

  // Single entry point for every "Book Trial" CTA — tracks the click (tagged
  // with the page it fired from) before opening the modal.
  const openBooking = () => {
    trackBookTrial(location.pathname);
    setBookingOpen(true);
  };

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar onBookTrial={openBooking} />
      {/* Scroll resets once the old page has faded out, so it never jumps to
          the top while still visible. */}
      <AnimatePresence mode="wait" initial={false} onExitComplete={scrollToTop}>
        <motion.main
          id="main"
          key={location.pathname}
          initial="initial"
          animate="animate"
          exit="exit"
          variants={pageMotion}
          transition={{ duration: reduce ? 0.2 : 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Suspense fallback={<PageSkeleton />}>
            <Routes location={location}>
              <Route path="/" element={<Home onBookTrial={openBooking} />} />
              <Route path="/programs" element={<Programs onBookTrial={openBooking} />} />
              <Route path="/coaches" element={<Coaches onBookTrial={openBooking} />} />
              <Route path="/transformations" element={<Transformations onBookTrial={openBooking} />} />
              <Route path="/blog" element={<Blog onBookTrial={openBooking} />} />
              <Route path="/blog/:id" element={<BlogPost onBookTrial={openBooking} />} />
              <Route path="/gallery" element={<Gallery onBookTrial={openBooking} />} />
              <Route path="/pricing" element={<Pricing onBookTrial={openBooking} />} />
              <Route path="/contact" element={<Contact onBookTrial={openBooking} />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <FloatingButtons onBookTrial={openBooking} />
      <ChatBot />
      {bookingOpen && (
        <Suspense fallback={null}>
          <TrialBookingModal onClose={() => setBookingOpen(false)} />
        </Suspense>
      )}
      {/* React Bits ClickSpark: blue spark burst on every click (public site only) */}
      <ClickSpark />
    </>
  );
}

// Everything below the router. Exported on its own so the build-time
// prerenderer (scripts/prerender.mjs) can mount it under a StaticRouter while
// the browser mounts it under BrowserRouter — same tree, same markup.
export function AppShell() {
  const [bookingOpen, setBookingOpen] = useState(false);
  return (
    <div className="App min-h-screen bg-obsidian text-white">
      <HelmetProvider>
        <ErrorBoundary>
          <AppContent bookingOpen={bookingOpen} setBookingOpen={setBookingOpen} />
        </ErrorBoundary>
      </HelmetProvider>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
