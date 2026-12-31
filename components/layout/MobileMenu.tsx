"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { buttonStyles } from "@/components/ui/Button";
import { navigation, START_A_PROJECT } from "@/lib/navigation";

/** The phone menu button and the full-screen menu it opens. */
const MobileMenu = () => {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => menu.current?.showModal()}
        className="focus-ring arrive flex size-11 cursor-pointer items-center justify-end rounded-sm [--delay:0.7s] [--from-x:20px]"
      >
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
          <path
            d="M2 10H26M2 18H26"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="menu fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-background text-foreground"
      >
        <div
          aria-hidden
          className="glow absolute -right-85 -bottom-70 size-190 opacity-60"
        />
        <div className="relative flex h-full flex-col justify-between overflow-y-auto px-6 pt-4 pb-6">
          <div>
            <div className="flex items-center justify-between">
              <Link href="/" onClick={close} className="focus-ring rounded-sm">
                <Image
                  src="/logo.png"
                  alt="CD Studio home"
                  width={128}
                  height={27}
                />
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={close}
                className="focus-ring flex size-11 cursor-pointer items-center justify-end rounded-sm"
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 28 28"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M6 6L22 22M22 6L6 22"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
            <nav aria-label="Main" className="mt-18">
              <ul className="flex flex-col items-start gap-6">
                {navigation.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={close}
                      className="focus-ring type-statement rounded-sm"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <Link
            href={START_A_PROJECT}
            onClick={close}
            className={`${buttonStyles} mt-10 w-full py-4`}
          >
            Start a Project
          </Link>
        </div>
      </dialog>
    </div>
  );
};

export default MobileMenu;
