import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { navigation, START_A_PROJECT } from "@/lib/navigation";
import MobileMenu from "./MobileMenu";

/**
 * Sits over the top of every page. The logo and links are light, so whatever
 * is behind it must stay dark.
 */
const Header = () => (
  <header className="absolute inset-x-0 top-0 z-20">
    <div className="mx-auto flex max-w-400 items-center justify-between px-6 py-4 md:px-8 lg:py-8">
      <Link href="/" className="focus-ring rounded-sm">
        <Image
          src="/logo.png"
          alt="CD Studio home"
          width={160}
          height={33}
          priority
          className="w-32 lg:w-40"
        />
      </Link>
      <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
        <ul className="flex items-center gap-9">
          {navigation.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                className="focus-ring type-label rounded-sm transition-colors hover:text-accent"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <Button href={START_A_PROJECT}>Start a Project</Button>
      </nav>
      <MobileMenu />
    </div>
  </header>
);

export default Header;
