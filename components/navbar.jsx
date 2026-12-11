"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { LanguageToggle } from "@/components/language-toggle";
import { Logo } from "@/components/logo";
import { useT } from "@/components/language-provider";
import { cn } from "@/lib/utils";

// Sticky charcoal navbar. On phones the links collapse into a hamburger menu.
// Login / Register are plain links for now; Step 4 turns them into an avatar menu when logged in.
export function Navbar() {
  const t = useT();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/browse", label: t.nav.browse },
    { href: "/planner", label: t.nav.planner },
    { href: "/dashboard", label: t.nav.dashboard },
  ];

  const linkClass =
    "inline-flex h-11 items-center rounded-lg px-3 text-base font-semibold text-secondary-foreground/85 outline-none hover:bg-secondary-foreground/10 hover:text-secondary-foreground focus-visible:ring-3 focus-visible:ring-ring aria-[current=page]:text-primary aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8";

  const authLinks = (
    <>
      <Link
        href="/login"
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "text-secondary-foreground hover:bg-secondary-foreground/10 hover:text-secondary-foreground",
        )}
        onClick={() => setOpen(false)}
      >
        {t.nav.login}
      </Link>
      <Link href="/register" className={buttonVariants()} onClick={() => setOpen(false)}>
        {t.nav.register}
      </Link>
    </>
  );

  return (
    // --ring is set to amber here so the focus ring is visible on the dark background
    <header className="bg-secondary text-secondary-foreground sticky top-0 z-50 [--ring:var(--primary)]">
      <a
        href="#main"
        className="focus:bg-primary focus:text-primary-foreground sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-2 focus:z-50 focus:rounded-lg focus:px-4 focus:py-2 focus:font-semibold"
      >
        {t.nav.skip}
      </a>

      <div className="container-page flex h-16 items-center gap-1 sm:gap-2">
        <Link
          href="/"
          className="focus-visible:ring-ring rounded-lg outline-none focus-visible:ring-3"
        >
          <Logo />
        </Link>

        {/* Desktop links */}
        <nav aria-label={t.nav.mainNav} className="ms-6 hidden items-center gap-1 md:flex">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={linkClass}
              aria-current={pathname.startsWith(href) ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-2">
          <LanguageToggle />
          <div className="hidden items-center gap-2 md:flex">{authLinks}</div>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.menu}
            onClick={() => setOpen(!open)}
            className="hover:bg-secondary-foreground/10 focus-visible:ring-ring inline-flex size-11 cursor-pointer items-center justify-center rounded-lg outline-none focus-visible:ring-3 md:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label={t.nav.mainNav}
          className="container-page border-secondary-foreground/15 flex flex-col gap-1 border-t pt-2 pb-4 md:hidden"
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={linkClass}
              aria-current={pathname.startsWith(href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <div className="mt-2 flex gap-2">{authLinks}</div>
        </nav>
      )}
    </header>
  );
}
