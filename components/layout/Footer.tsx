import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

const Footer = () => (
  <footer className="mx-auto flex w-full max-w-400 items-center justify-between overflow-x-clip px-6 py-8 md:px-8">
    <Reveal from="left" atPageEnd>
      <Link href="/" className="focus-ring block rounded-sm">
        <Image src="/logo.png" alt="CD Studio home" width={128} height={27} />
      </Link>
    </Reveal>
    <Reveal from="right" delay={0.15} atPageEnd>
      <p className="type-label opacity-60">
        © {new Date().getFullYear()} CD Studio
      </p>
    </Reveal>
  </footer>
);

export default Footer;
