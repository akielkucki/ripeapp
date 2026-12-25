import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#meal-bases", label: "Meal bases" },
  { href: "/#plans", label: "Plans" },
  { href: "/#questions", label: "Questions" },
];

export function SiteFooter() {
  return (
    <footer className="relative bg-cocoa py-16 text-cream">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
          <p className="display text-6xl text-apricot">{site.name}</p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-9 gap-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="underline-offset-6 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-12 max-w-[44rem] text-base text-cream/75">
          © {site.year} {site.name}. We share general nutrition guidance, which
          doesn&apos;t replace advice from your doctor. Photos from Unsplash.
        </p>
      </div>
    </footer>
  );
}
