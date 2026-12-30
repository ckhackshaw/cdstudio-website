import Link from "next/link";
import { FC, ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
}

/** The solid pill. Also used on <button> elements, such as in the form. */
export const buttonStyles =
  "type-label inline-flex cursor-pointer items-center justify-center rounded-full bg-accent px-5.5 py-3 whitespace-nowrap text-background transition-colors duration-300 hover:bg-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground";

const Button: FC<ButtonProps> = ({ href, children, className = "" }) => (
  <Link href={href} className={`${buttonStyles} ${className}`}>
    {children}
  </Link>
);

export default Button;
