import useSmoothScroll from "../shared/useSmoothScroll";
import WhatsAppFloat from "../shared/WhatsAppFloat";
import { waLink } from "../data/madipakkam";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Studio from "./components/Studio";
import Programs from "./components/Programs";
import Steps from "./components/Steps";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Branches from "./components/Branches";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  useSmoothScroll();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Studio />
        <Programs />
        <Steps />
        <Gallery />
        <Reviews />
        <Branches />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat href={waLink("Hi Muscle Markz Madipakkam! I'd like to know about membership.")} />
    </>
  );
}
