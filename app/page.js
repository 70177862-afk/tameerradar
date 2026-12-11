import { Button } from "@/components/ui/button";

// Temporary placeholder landing page (Step 1).
// The real landing page is built in Step 3 using Design.md.
export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-6 text-center">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">TameerRadar</h1>
      <p className="text-muted-foreground max-w-md">
        Describe your construction job in English, Urdu or Roman Urdu. We tell you which machines,
        materials and contractors you need — and the best place and time to get them.
      </p>
      <Button disabled>Coming soon</Button>
    </main>
  );
}
