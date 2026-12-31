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
      {/* The first light bursts out of the blue glow in About. */}
      <Room
        slug="original-flava"
        line="Caribbean cooking, in your pocket."
        origin={{ x: 94, y: 75 }}
        followed
      />
      <Room
        slug="uncle-johns-bakery"
        line="A family bakery, proud of its roots."
        origin={{ x: 12, y: 85 }}
      />
      <Gallery />
      <Services />
      <ContactSection />
    </>
  );
}
