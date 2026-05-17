import type { Metadata } from "next";
import { AppShell } from "@/components/layout";
import { QRWorkspace } from "@/components/qr";
import { GeneratorIntro } from "./GeneratorIntro";

export const metadata: Metadata = {
  title: "Generador QR estático gratis — QR Studio",
  description:
    "Use QR Studio para crear, personalizar y descargar códigos QR estáticos reales en PNG.",
  alternates: {
    canonical: "/generator",
  },
};

export default function GeneratorPage() {
  return (
    <AppShell>
      <GeneratorIntro />
      <QRWorkspace showIntro={false} />
    </AppShell>
  );
}
