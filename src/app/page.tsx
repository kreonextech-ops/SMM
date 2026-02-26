import { Hero } from "@/components/Hero";
import Features from "@/components/Features";
import { Transformations } from "@/components/Transformations";
import { CTA } from "@/components/CTA";

export default function Home() {
  return (
    <div className="relative w-full flex flex-col items-center overflow-hidden">
      <Hero />

      {/* The Kreonex Flip + Content Upgrade — right after hero */}
      <Transformations />

      {/* Visual Break / Divider */}
      <div className="w-full max-w-5xl h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent my-10"></div>

      <Features />
      <CTA />
    </div>
  );
}
