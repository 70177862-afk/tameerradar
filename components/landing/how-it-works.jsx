"use client";

import { BadgeCheck, ClipboardList, Info, Sparkles } from "lucide-react";
import { useT } from "@/components/language-provider";

// The 3-step "How it works" section, plus the honesty label for AI output.
export function HowItWorks() {
  const t = useT();

  const steps = [
    { icon: ClipboardList, title: t.how.step1Title, text: t.how.step1Text },
    { icon: Sparkles, title: t.how.step2Title, text: t.how.step2Text },
    { icon: BadgeCheck, title: t.how.step3Title, text: t.how.step3Text },
  ];

  return (
    <section aria-labelledby="how-title" className="container-page py-8 sm:py-12">
      <h2 id="how-title">{t.how.title}</h2>
      <ol className="mt-6 grid gap-4 md:grid-cols-3">
        {steps.map(({ icon: Icon, title, text }, index) => (
          <li
            key={title}
            className="border-border bg-card shadow-card flex gap-4 rounded-xl border p-5 md:flex-col"
          >
            <span
              className="bg-secondary text-secondary-foreground flex size-11 shrink-0 items-center justify-center rounded-full text-lg font-bold"
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <div className="space-y-2">
              <h3 className="flex items-center gap-2">
                <Icon className="text-primary size-5" aria-hidden="true" />
                {title}
              </h3>
              <p className="text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="text-muted-foreground mt-4 flex items-center gap-2 text-sm font-medium">
        <Info className="size-4 shrink-0" aria-hidden="true" />
        {t.how.note}
      </p>
    </section>
  );
}
