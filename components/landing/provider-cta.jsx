"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useT } from "@/components/language-provider";

// "For providers" call to action: invites equipment owners and suppliers to register.
export function ProviderCta() {
  const t = useT();

  return (
    <section aria-labelledby="providers-title" className="container-page py-8 sm:py-12">
      <div className="bg-secondary text-secondary-foreground flex flex-col gap-6 rounded-xl p-6 [--ring:var(--primary)] sm:p-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl space-y-2">
          <h2 id="providers-title" className="text-secondary-foreground">
            {t.providers.title}
          </h2>
          <p className="text-secondary-foreground/85">{t.providers.text}</p>
        </div>
        <Link href="/register" className={buttonVariants({ size: "lg" })}>
          {t.providers.cta}
          <ArrowRight className="rtl:rotate-180" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
