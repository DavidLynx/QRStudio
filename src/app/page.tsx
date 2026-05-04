import { AppShell } from "@/components/layout";
import { QRWorkspace } from "@/components/qr";
import { LandingSections } from "@/components/landing";
import { JsonLd } from "@/components/seo";

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <AppShell>
        <QRWorkspace />
        <LandingSections />
      </AppShell>
    </>
  );
}
