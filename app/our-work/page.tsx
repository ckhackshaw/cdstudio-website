import type { Metadata } from "next";
import OurWork from "@/components/our-work/OurWork";

export const metadata: Metadata = {
  title: "Our work",
  description:
    "Brands, websites, apps and campaigns by CD Studio, including Original Flava, Uncle John’s Bakery and The Gym Kitchen.",
};

export default function OurWorkPage() {
  return <OurWork />;
}
