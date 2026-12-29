import Reveal from "@/components/ui/Reveal";
import ScrollHeadline from "@/components/ui/ScrollHeadline";
import { otherServices } from "@/lib/services";

const OtherServices = () => (
  <section id="other-services" className="page-width py-28 md:py-40">
    <ScrollHeadline text="Other services" className="type-statement" />
    <Reveal>
      <p className="type-body mt-4 max-w-95 md:mt-6">
        The things that keep your brand working after launch.
      </p>
    </Reveal>
    <ul className="mt-12 md:mt-20">
      {otherServices.map(({ name, details }) => (
        <li
          key={name}
          className="grid gap-2 border-t border-foreground/20 py-6 md:grid-cols-2 md:gap-12 md:py-8"
        >
          <h3 className="type-card">{name}</h3>
          {typeof details === "string" ? (
            <p className="type-body max-w-105">{details}</p>
          ) : (
            <ul className="type-body grid gap-1 md:gap-2">
              {details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  </section>
);

export default OtherServices;
