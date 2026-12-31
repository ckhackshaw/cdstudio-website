import Image from "next/image";
import Link from "next/link";
import { CSSProperties } from "react";
import Button from "@/components/ui/Button";
import { navigation, START_A_PROJECT } from "@/lib/navigation";
import MobileMenu from "./MobileMenu";

/** Seconds into the page load: the links follow the logo, one by one. */
const LINKS_START = 0.5;
const LINK_GAP = 0.15;
const LINK_TIME = 0.4;
/** The button waits until the last link has landed. */
const BUTTON_START =
  LINKS_START + (navigation.length - 1) * LINK_GAP + LINK_TIME;

/**
 * Sits over the top of every page. The logo and links are light, so whatever
 * is behind it must stay dark. Its parts arrive in sequence on first load.
 */
const Header = () => (
  <header className="absolute inset-x-0 top-0 z-20">
    <div className="mx-auto flex max-w-400 items-center justify-between px-6 py-4 md:px-8 lg:py-8">
      <Link
        href="/"
        className="focus-ring arrive rounded-sm [--from-x:-60px] [--time:0.9s]"
      >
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
          {navigation.map(({ label, href }, index) => (
            <li
              key={href}
              style={
                {
                  "--delay": `${LINKS_START + index * LINK_GAP}s`,
                  "--time": `${LINK_TIME}s`,
                } as CSSProperties
              }
              className="arrive [--from-y:12px]"
            >
              <Link
                href={href}
                className="focus-ring type-label rounded-sm transition-colors hover:text-accent"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <div
          style={{ "--delay": `${BUTTON_START}s` } as CSSProperties}
          className="arrive [--from-x:20px]"
        >
          <Button href={START_A_PROJECT}>Start a Project</Button>
        </div>
      </nav>
      <MobileMenu />
    </div>
  </header>
);

export default Header;
