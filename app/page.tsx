import About from "@/components/home/About";
import Gallery from "@/components/home/Gallery";
import Hero from "@/components/home/Hero";
import Room from "@/components/home/Room";
import Services from "@/components/home/Services";
import ContactSection from "@/components/layout/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Room slug="original-flava" line="Caribbean cooking, in your pocket." />
      <Gallery />
      <Services />
      <ContactSection />
    </>
  );
}
