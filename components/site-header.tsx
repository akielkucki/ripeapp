import Link from "next/link";
import { site } from "@/lib/site";
import { ButtonLink } from "./button";
import { SiteMenu } from "./site-menu";

export function SiteHeader() {
  return (
    <header className="sticky top-4 z-50 -mb-18 h-18">
      <div className="wrap flex h-full items-center justify-between rounded-full bg-cream pr-2 pl-5 sm:pr-3 sm:pl-7 text-cocoa shadow-[0_8px_30px_rgb(51_21_10/0.14)]">
        <Link
          href="/"
          className="display text-[2rem] leading-none text-orange-deep"
          aria-label={`${site.name}, home`}
        >
          {site.name}
        </Link>
        <div className="flex items-center gap-1 sm:gap-4">
          <ButtonLink
            href="/#meal-bases"
            look="orange"
            size="sm"
            className="py-3.5 max-sm:px-4 hover:bg-cream border-2 hover:border-orange border-cream"
          >
            Get Started
          </ButtonLink>
          <SiteMenu />
        </div>
      </div>
    </header>
  );
}
