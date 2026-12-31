import Reveal from "@/components/ui/Reveal";
import ScrollHeadline from "@/components/ui/ScrollHeadline";
import { clients } from "@/lib/about";
import ClientLogo from "./ClientLogo";

const Clients = () => (
  <section className="page-width py-28 md:py-40">
    <ScrollHeadline text="Who we’ve worked with" className="type-statement" />
    <Reveal>
      <p className="type-body mt-4 max-w-110 md:mt-6">
        From start-ups to global brands, here are some of the businesses we’ve
        helped connect with their customers.
      </p>
    </Reveal>
    <ul className="mt-14 grid grid-cols-2 gap-6 md:mt-20 md:grid-cols-4 md:gap-12">
      {clients.map((client, index) => (
        <li key={client.name}>
          <Reveal from="left" delay={(index % 4) * 0.1}>
            <ClientLogo client={client} />
          </Reveal>
        </li>
      ))}
    </ul>
  </section>
);

export default Clients;
