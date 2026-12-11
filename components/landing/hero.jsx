"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useT } from "@/components/language-provider";
import { SearchBar } from "@/components/landing/search-bar";

// Hero: headline, search bar and the main call to action ("Plan my project").
export function Hero() {
  const t = useT();

  return (
    <section className="relative overflow-hidden">
      {/* Decorative radar rings (original artwork, hidden from screen readers) */}
      <svg
        viewBox="0 0 400 400"
        aria-hidden="true"
        className="text-primary/25 pointer-events-none absolute -end-24 -top-16 size-80 md:size-[28rem]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="200" cy="200" r="190" />
        <circle cx="200" cy="200" r="130" />
        <circle cx="200" cy="200" r="70" />
        <path d="M200 200 L330 70" strokeLinecap="round" />
      </svg>

      <div className="container-page relative py-10 sm:py-16">
        <h1 className="max-w-3xl md:text-[2.5rem] md:leading-[3rem]">{t.hero.title}</h1>
        <p className="text-muted-foreground mt-4 max-w-2xl text-lg">{t.hero.subtitle}</p>

        <div className="mt-8 max-w-4xl">
          <SearchBar />
        </div>

        <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <Link href="/planner" className={buttonVariants({ size: "lg" })}>
            {t.hero.plannerCta}
            <ArrowRight className="rtl:rotate-180" aria-hidden="true" />
          </Link>
          <p className="text-muted-foreground">{t.hero.plannerHint}</p>
        </div>
      </div>
    </section>
  );
}
