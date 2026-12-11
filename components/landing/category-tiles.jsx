"use client";

import Link from "next/link";
import {
  BrickWall,
  Construction,
  Cylinder,
  Forklift,
  HardHat,
  Mountain,
  Package,
  PaintBucket,
  Ruler,
  Shovel,
  Tractor,
  Truck,
} from "lucide-react";
import { useT } from "@/components/language-provider";
import { CATEGORIES } from "@/lib/constants";

// One icon per category key (every tile also has a text label, so icons are never the only clue)
const ICONS = {
  excavator: Shovel,
  bulldozer: Tractor,
  loader: Forklift,
  crane: Construction,
  roller: Cylinder,
  mixerDumper: Truck,
  cement: Package,
  steel: Ruler,
  bricks: BrickWall,
  sandCrush: Mountain,
  tilesPaint: PaintBucket,
  contractors: HardHat,
};

// Grid of category tiles. Each one opens Browse already filtered by that category.
export function CategoryTiles() {
  const t = useT();

  return (
    <section aria-labelledby="categories-title" className="container-page py-8 sm:py-12">
      <h2 id="categories-title">{t.categories.title}</h2>
      <ul className="mt-6 grid auto-rows-fr grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-6">
        {CATEGORIES.map(({ key }) => {
          const Icon = ICONS[key];
          return (
            <li key={key}>
              <Link
                href={`/browse?category=${key}`}
                className="border-border bg-card text-secondary shadow-card hover:shadow-card-hover flex h-full min-h-32 flex-col items-center justify-start gap-3 rounded-xl border p-4 text-center font-semibold transition-shadow"
              >
                <span className="bg-primary/20 flex size-12 items-center justify-center rounded-full">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                {t.categories[key]}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
