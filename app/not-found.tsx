import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import PageTitle from "@/components/ui/PageTitle";
import TextLink from "@/components/ui/TextLink";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="relative flex min-h-[calc(100svh-5.65rem)] items-center overflow-hidden pt-24 pb-24">
      <div
        aria-hidden
        className="glow absolute top-[-13.75rem] left-2.5 size-180 opacity-60 md:top-[-18.75rem] md:right-[-25rem] md:left-auto md:h-225 md:w-275 md:opacity-50"
      />
      <div className="relative mx-auto w-full max-w-400 px-6 md:px-8">
        <PageTitle text="Page not found" />
        <p className="type-body mt-4 mb-8 max-w-110 md:mt-6">
          That page has moved or never existed. Our work is a good place to
          start.
        </p>
        <div className="flex items-center gap-8">
          <Button href="/our-work">See our work</Button>
          <TextLink href="/">Back to home</TextLink>
        </div>
      </div>
    </section>
  );
}
