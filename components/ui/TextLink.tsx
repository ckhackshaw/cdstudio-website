import Link from "next/link";
import { FC, ReactNode } from "react";

interface TextLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

const TextLink: FC<TextLinkProps> = ({
  href,
  children,
  className = "text-accent",
}) => (
  <Link
    href={href}
    className={`focus-ring type-label inline-block rounded-sm underline decoration-1 underline-offset-4 hover:decoration-2 ${className}`}
  >
    {children}
  </Link>
);

export default TextLink;
