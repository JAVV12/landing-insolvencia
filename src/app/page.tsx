import { StickyCountdown } from "@/components/ui/StickyCountdown";
import { Hero } from "@/components/sections/Hero";
import { PainPoints } from "@/components/sections/PainPoints";
import { TheLaw } from "@/components/sections/TheLaw";
import { LawyerAuthority } from "@/components/sections/LawyerAuthority";
import { Roadmap } from "@/components/sections/Roadmap";
import { OfferAndGuarantee } from "@/components/sections/OfferAndGuarantee";

export default function Home() {
  return (
    <main className="min-h-screen">
      <StickyCountdown />
      <Hero />
      <PainPoints />
      <TheLaw />
      <LawyerAuthority />
      <Roadmap />
      <OfferAndGuarantee />
    </main>
  );
}
