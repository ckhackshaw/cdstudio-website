import type { Metadata } from "next";
import ContactSection from "@/components/layout/ContactSection";
import OtherServices from "@/components/our-services/OtherServices";
import ServiceSection from "@/components/our-services/ServiceSection";
import PageIntro from "@/components/ui/PageIntro";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Our services",
  description:
    "Websites, apps, branding and social media, from the first idea to launch. Plus website management, SEO, campaigns, print and consultancy.",
};

export default function OurServicesPage() {
  return (
    <>
      <PageIntro
        title="Our services"
        text="Websites, apps, branding and social media, from the first idea to launch and beyond."
      />
      {services.map((service) => (
        <ServiceSection key={service.id} service={service} />
      ))}
      <OtherServices />
      <ContactSection />
    </>
  );
}
