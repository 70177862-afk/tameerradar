"use client";

import Link from "next/link";
import { ArrowLeft, Construction } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useT } from "@/components/language-provider";

// Friendly placeholder for pages that are not built yet.
// `page` is one of the keys in t.comingSoon.pages (browse, planner, dashboard, login, register, privacy).
export function ComingSoon({ page }) {
  const t = useT();

  return (
    <div className="container-page flex justify-center py-12 sm:py-20">
      <div className="border-border bg-card shadow-card w-full max-w-md space-y-4 rounded-xl border p-8 text-center">
        <span className="bg-primary/20 mx-auto flex size-14 items-center justify-center rounded-full">
          <Construction className="text-secondary size-7" aria-hidden="true" />
        </span>
        <p className="bg-primary/20 text-secondary inline-block rounded-full px-3 py-1 text-sm font-semibold">
          {t.comingSoon.badge}
        </p>
        <h1>{t.comingSoon.pages[page]}</h1>
        <p className="text-muted-foreground">{t.comingSoon.text}</p>
        <Link href="/" className={buttonVariants({ size: "lg" })}>
          <ArrowLeft className="rtl:rotate-180" aria-hidden="true" />
          {t.comingSoon.backHome}
        </Link>
      </div>
    </div>
  );
}
