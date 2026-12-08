import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import useSmoothScroll from "../shared/useSmoothScroll";
import WhatsAppFloat from "../shared/WhatsAppFloat";
import { waLink } from "../data/velachery";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Branches from "./components/Branches";
import Faq from "./components/Faq";
import CtaBand from "./components/CtaBand";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CursorGlow from "./components/CursorGlow";

export default function App() {
  const [loading, setLoading] = useState(true);
  const reduceMotion = useSmoothScroll();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25, mass: 0.3 });

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), reduceMotion ? 0 : 1400);
    return () => clearTimeout(t);
  }, [reduceMotion]);

  return (
    <>
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero ready={!loading} />
        <Marquee />
        <About />
        <Services />
        <WhyUs />
        <Gallery />
        <Reviews />
        <Branches />
        <Faq />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat href={waLink("Hi Muscle Markz Velachery! I'd like to know about membership.")} />
    </>
  );
}
