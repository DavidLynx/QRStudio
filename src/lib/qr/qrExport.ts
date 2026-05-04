import type { QRConfig } from "@/types/qr";
import { createQRCodeStyling } from "./qrStyling";

const DEFAULT_FILE_NAME = "qr-studio-code";

export function getQRFileName(name?: string) {
  const baseName = name?.trim() ? name.trim() : DEFAULT_FILE_NAME;
  const sanitizedName = baseName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return sanitizedName || DEFAULT_FILE_NAME;
}

// Exports the current static QR as PNG without backend or external APIs.
export async function downloadQRCodeAsPng(config: QRConfig) {
  if (!config.value.trim()) {
    return false;
  }

  const qrCode = await createQRCodeStyling(config);
  await qrCode.download({
    name: getQRFileName(config.name),
    extension: "png",
  });

  return true;
}
