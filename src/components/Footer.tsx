import React from "react";
import Link from "next/link";
import { FOOTER_LINKS, SITE_CONFIG } from "@/data/site";
import { BeejomLogo } from "./BeejomLogo";

export function Footer() {
  return (
    <footer className="bg-[#2A1D10] text-[#D9CDB3]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-5 px-5 py-9 text-[14px] md:flex-row md:items-center md:px-10 lg:px-14">
        <Link
          href="/"
          aria-label="Beejom home"
          className="inline-flex min-h-[44px] items-center transition-opacity duration-300 hover:opacity-90"
        >
          <BeejomLogo variant="light" className="h-[56px] w-auto" />
        </Link>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-2 gap-y-2">
          {FOOTER_LINKS.map((link, idx) => (
            <React.Fragment key={link.href}>
              <Link
                href={link.href}
                className="inline-flex min-h-[44px] items-center px-1.5 transition-colors hover:text-[#F6F0E4]"
              >
                {link.label}
              </Link>
              {idx < FOOTER_LINKS.length - 1 && (
                <span aria-hidden="true" className="text-[#D9CDB3]/45">
                  ·
                </span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <span className="text-[#D9CDB3]/90">{SITE_CONFIG.tagline}</span>
      </div>
    </footer>
  );
}
