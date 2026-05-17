import { AppShell } from "@/components/layout";
import { LandingSections } from "@/components/landing";
import { JsonLd } from "@/components/seo";

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <AppShell>
        <LandingSections />
      </AppShell>
    </>
  );
}
