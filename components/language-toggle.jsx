"use client";

import { useLanguage } from "@/components/language-provider";

// The "EN | اردو" switch. Fixed labels: each language is always shown in its own script.
const OPTIONS = [
  { code: "en", label: "EN" },
  { code: "ur", label: "اردو" },
];

export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className="border-secondary-foreground/40 inline-flex overflow-hidden rounded-lg border"
    >
      {OPTIONS.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className="text-secondary-foreground hover:bg-secondary-foreground/10 focus-visible:ring-ring aria-pressed:bg-primary aria-pressed:text-primary-foreground h-11 min-w-11 cursor-pointer px-2.5 text-base font-semibold outline-none focus-visible:ring-3 focus-visible:ring-inset"
        >
          {label}
        </button>
      ))}
    </div>
  );
}
