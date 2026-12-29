import Image from "next/image";
import Link from "next/link";

const Footer = () => (
  <footer className="mx-auto flex w-full max-w-400 items-center justify-between px-6 py-8 md:px-8">
    <Link href="/" className="focus-ring rounded-sm">
      <Image src="/logo.png" alt="CD Studio home" width={128} height={27} />
    </Link>
    <p className="type-label opacity-60">
      © {new Date().getFullYear()} CD Studio
    </p>
  </footer>
);

export default Footer;
