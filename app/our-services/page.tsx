import type { Metadata } from "next";
import ContactSection from "@/components/layout/ContactSection";
import OtherServices from "@/components/our-services/OtherServices";
import Services from "@/components/our-services/Services";

export const metadata: Metadata = {
  title: "Our services",
  description:
    "Websites, apps, branding and social media, from the first idea to launch. Plus website management, SEO, campaigns, print and consultancy.",
};

export default function OurServicesPage() {
  return (
    <>
      <Services />
      <OtherServices />
      <ContactSection />
    </>
  );
}
