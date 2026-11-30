import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Suspense } from "react";
import { motion } from "framer-motion";
import { Footer } from "./Footer";
import { MobileJoinBar } from "./MobileJoinBar";
import { Navbar } from "./Navbar";
import { WhatsAppButton } from "./WhatsAppButton";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

function RouteFallback() {
  return (
    <div className="grid min-h-[40vh] place-items-center text-[11px] tracking-[0.28em] text-gold uppercase">
      Loading
    </div>
  );
}

export function Layout() {
  const location = useLocation();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    let tries = 0;
    let frame = 0;
    const go = () => {
      if (location.hash) {
        const id = decodeURIComponent(location.hash.slice(1));
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
          return;
        }
        if (tries < 24) {
          tries += 1;
          frame = requestAnimationFrame(go);
          return;
        }
      }
      window.scrollTo(0, 0);
    };
    frame = requestAnimationFrame(go);
    return () => cancelAnimationFrame(frame);
  }, [location, reduced]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <motion.main
        id="main"
        key={location.pathname}
        initial={reduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </motion.main>
      <Footer />
      <div className="h-20 md:hidden" aria-hidden="true" />
      <WhatsAppButton />
      <MobileJoinBar />
    </>
  );
}
