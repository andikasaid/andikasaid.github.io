import { BlueprintHud } from "@/components/blueprint/BlueprintHud";
import { NetworkHero } from "@/components/hero/NetworkHero";
import { PhysicsPit } from "@/components/stack/PhysicsPit";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { ScrollTimeline } from "@/components/timeline/ScrollTimeline";
import { CertGrid } from "@/components/certs/CertGrid";
import { ContactFooter } from "@/components/contact/ContactFooter";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[var(--bg)] text-[var(--ink)]">
      <BlueprintHud />
      <main className="flex-1">
        <NetworkHero />
        <PhysicsPit />
        <ProjectShowcase />
        <ScrollTimeline />
        <CertGrid />
      </main>
      <ContactFooter />
    </div>
  );
}
