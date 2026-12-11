"use client";

import Link from "next/link";
import { Logo } from "@/components/logo";
import { useT } from "@/components/language-provider";

// Charcoal footer with quick links and the honesty notes (AI estimate + demo data).
export function Footer() {
  const t = useT();

  const links = [
    { href: "/browse", label: t.nav.browse },
    { href: "/planner", label: t.nav.planner },
    { href: "/register", label: t.footer.forProviders },
    { href: "/privacy", label: t.footer.privacy },
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground mt-12 [--ring:var(--primary)]">
      <div className="container-page grid gap-8 py-10 md:grid-cols-2">
        <div className="space-y-3">
          <Logo />
          <p className="text-secondary-foreground/80 max-w-sm">{t.brand.tagline}</p>
        </div>

        <nav aria-label={t.footer.links}>
          <h2 className="text-secondary-foreground mb-2 text-base font-semibold">
            {t.footer.links}
          </h2>
          <ul className="flex flex-wrap gap-x-2 gap-y-1">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-secondary-foreground/85 hover:text-secondary-foreground focus-visible:ring-ring inline-flex h-11 items-center rounded-lg px-2 underline-offset-4 outline-none hover:underline focus-visible:ring-3"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-secondary-foreground/15 border-t">
        <div className="container-page text-secondary-foreground/75 space-y-1 py-6 text-sm">
          <p>{t.footer.aiNote}</p>
          <p>{t.footer.demoNote}</p>
          <p>{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
