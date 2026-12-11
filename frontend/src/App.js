import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Lenis from "lenis";
import ErrorBoundary from "./components/ErrorBoundary";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import ParticleBackground from "./components/ParticleBackground";
import ScrollTop from "./components/ScrollTop";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import { setLenis } from "./lib/scroll";
import useSEO from "./hooks/useSEO";

function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Shell() {
  const [booting, setBooting] = useState(true);
  useSEO(
    "Muthu M Prasanna — DevOps Engineer | AWS Cloud Engineer",
    "Portfolio of Muthu M Prasanna, DevOps Engineer & AWS Cloud Engineer based in Chennai, India. AWS infrastructure, Docker, Kubernetes, Jenkins CI/CD, Terraform and Linux automation."
  );

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    setLenis(lenis);
    let raf;
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = booting ? "hidden" : "";
  }, [booting]);

  return (
    <>
      <Loader onDone={() => setBooting(false)} />
      <ParticleBackground />
      <CustomCursor />
      <Navbar />
      <RouteEffects />
      <Routes>
        <Route path="/" element={<Home ready={!booting} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <ScrollTop />
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Shell />
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
