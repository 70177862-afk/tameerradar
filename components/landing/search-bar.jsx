"use client";

import { useId } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT } from "@/components/language-provider";
import { CATEGORIES, CITIES } from "@/lib/constants";

const fieldClass =
  "h-11 w-full rounded-lg border border-input bg-card px-3 text-base text-foreground placeholder:text-muted-foreground";

// Big search bar: text + category + city. It is a normal GET form, so it works without
// JavaScript and simply opens /browse?q=...&category=...&city=... (the Browse page is Step 5).
export function SearchBar() {
  const t = useT();
  const id = useId();

  return (
    <form
      action="/browse"
      method="get"
      role="search"
      className="bg-card shadow-card grid gap-3 rounded-xl p-4 md:grid-cols-[2fr_1fr_1fr_auto]"
    >
      <div>
        <label htmlFor={`${id}-q`} className="sr-only">
          {t.hero.searchLabel}
        </label>
        <input
          id={`${id}-q`}
          name="q"
          type="search"
          placeholder={t.hero.searchPlaceholder}
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor={`${id}-category`} className="sr-only">
          {t.hero.categoryLabel}
        </label>
        <select id={`${id}-category`} name="category" className={fieldClass} defaultValue="">
          <option value="">{t.hero.allCategories}</option>
          {CATEGORIES.map(({ key }) => (
            <option key={key} value={key}>
              {t.categories[key]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={`${id}-city`} className="sr-only">
          {t.hero.cityLabel}
        </label>
        <select id={`${id}-city`} name="city" className={fieldClass} defaultValue="">
          <option value="">{t.hero.allCities}</option>
          {CITIES.map(({ name }) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>

      <Button type="submit" variant="dark">
        <Search aria-hidden="true" />
        {t.hero.searchButton}
      </Button>
    </form>
  );
}
