import { Hero } from "@/components/landing/hero";
import { CategoryTiles } from "@/components/landing/category-tiles";
import { HowItWorks } from "@/components/landing/how-it-works";
import { ProviderCta } from "@/components/landing/provider-cta";

// Landing page: explains the product in 10 seconds (Design.md section 8).
export default function Home() {
  return (
    <>
      <Hero />
      <CategoryTiles />
      <HowItWorks />
      <ProviderCta />
    </>
  );
}
