import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Preloader from "@/components/Preloader";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Works from "@/components/Works";
import Showreel from "@/components/Showreel";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Awards from "@/components/Awards";
import Quotes from "@/components/Quotes";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <Preloader />
      <Header />
      <main>
        <Hero />
        <About />
        <Works />
        <Showreel />
        <Stats />
        <Services />
        <Gallery />
        <Awards />
        <Quotes />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
