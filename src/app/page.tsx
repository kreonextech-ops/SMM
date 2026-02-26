import { Hero } from "@/components/Hero";
import dynamic from "next/dynamic";

/* ── Phase 1: Lazy-load heavy below-the-fold components ──
   Only the Hero ships in the initial JS bundle.
   Everything else is code-split into separate chunks and
   loaded on demand, cutting initial parse/exec by ~10×. */

const Transformations = dynamic(() =>
  import("@/components/Transformations").then((m) => ({ default: m.Transformations })),
  { ssr: false }
);

const Features = dynamic(() => import("@/components/Features"), { ssr: false });

const CTA = dynamic(() =>
  import("@/components/CTA").then((m) => ({ default: m.CTA })),
  { ssr: false }
);

export default function Home() {
  return (
    <div className="relative w-full flex flex-col items-center overflow-x-hidden">
      <Hero />

      {/* The Kreonex Flip + Content Upgrade — right after hero */}
      <Transformations />

      {/* Visual Break / Divider */}
      <div className="w-full max-w-5xl h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent my-6 sm:my-8 lg:my-10"></div>

      <Features />
      <CTA />
    </div>
  );
}
