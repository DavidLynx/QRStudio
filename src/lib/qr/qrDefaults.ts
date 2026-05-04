import type { QRConfig } from "@/types/qr";
import { createId } from "@/lib/utils/id";

const now = new Date(0).toISOString();

// Static defaults are useful for tests and documentation.
export const DEFAULT_QR_CONFIG: QRConfig = {
  id: "qr_default",
  name: "",
  value: "",
  qrColor: "#111111",
  backgroundColor: "#ffffff",
  transparentBackground: false,
  size: 320,
  margin: 2,
  errorCorrectionLevel: "H",
  dotStyle: "rounded",
  cornerSquareStyle: "extra-rounded",
  cornerDotStyle: "dot",
  cornerSquareColor: "#111111",
  cornerDotColor: "#111111",
  logo: null,
  logoSize: 0.22,
  logoMargin: 6,
  hideBackgroundDots: true,
  icon: null,
  createdAt: now,
  updatedAt: now,
};

export function normalizeQRConfig(config: QRConfig): QRConfig {
  return {
    ...DEFAULT_QR_CONFIG,
    ...config,
    cornerSquareColor: config.cornerSquareColor ?? config.qrColor,
    cornerDotColor: config.cornerDotColor ?? config.qrColor,
    logo: config.logo ?? null,
    logoSize: config.logoSize ?? DEFAULT_QR_CONFIG.logoSize,
    logoMargin: config.logoMargin ?? DEFAULT_QR_CONFIG.logoMargin,
    hideBackgroundDots:
      config.hideBackgroundDots ?? DEFAULT_QR_CONFIG.hideBackgroundDots,
  };
}

// Creates a fresh editable QR draft with browser-safe local metadata.
export function createDefaultQRConfig(): QRConfig {
  const timestamp = new Date().toISOString();

  return {
    ...normalizeQRConfig(DEFAULT_QR_CONFIG),
    id: createId("qr"),
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}
