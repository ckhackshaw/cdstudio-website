import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import ScrollHeadline from "@/components/ui/ScrollHeadline";
import ServiceList from "./ServiceList";

const Services = () => (
  <section className="py-28 md:py-40">
    <div className="page-width">
      <ScrollHeadline text="What we do" className="type-statement" />
    </div>
    <div className="my-10 md:my-14">
      <ServiceList />
    </div>
    <Reveal className="page-width pt-4 md:pt-10">
      <div className="flex flex-col gap-5 md:flex-row md:justify-between md:gap-12">
        <h3 className="type-card">Other services</h3>
        <div className="flex flex-col items-start gap-5 md:w-80 md:gap-6">
          <p className="type-body">
            From SEO to market strategy, we can help with the rest too.
          </p>
          <Button href="/our-services">See all services</Button>
        </div>
      </div>
    </Reveal>
  </section>
);

export default Services;
