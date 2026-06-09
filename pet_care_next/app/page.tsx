import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import EnvironmentCarousel from "./components/EnvironmentCarousel";
import MapSection from "./components/MapSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <About />
      <EnvironmentCarousel />
      <MapSection />
      <Contact />
      <Footer />
    </>
  );
}
