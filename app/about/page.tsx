import type { Metadata } from "next";
import Clients from "@/components/about/Clients";
import Intro from "@/components/about/Intro";
import Process from "@/components/about/Process";
import Team from "@/components/about/Team";
import ContactSection from "@/components/layout/ContactSection";

export const metadata: Metadata = {
  title: "About us",
  description:
    "CD Studio is Courtney and Craig: branding, websites and apps under one roof. Meet the team, see how we work and who we have worked with.",
};

export default function AboutPage() {
  return (
    <>
      <Intro />
      <Team />
      <Process />
      <Clients />
      <ContactSection />
    </>
  );
}
