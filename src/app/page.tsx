import { BlueprintHud } from "@/components/blueprint/BlueprintHud";
import { NetworkHero } from "@/components/hero/NetworkHero";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { PhysicsPit } from "@/components/stack/PhysicsPit";
import { ScrollTimeline } from "@/components/timeline/ScrollTimeline";
import { CertGrid } from "@/components/certs/CertGrid";
import { ContactFooter } from "@/components/contact/ContactFooter";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#f2f0e9] text-[#0a0a0a]">
      <BlueprintHud />
      <main className="flex-1">
        <NetworkHero />
        <ProjectShowcase />
        <PhysicsPit />
        <ScrollTimeline />
        <CertGrid />
      </main>
      <ContactFooter />
    </div>
  );
}
