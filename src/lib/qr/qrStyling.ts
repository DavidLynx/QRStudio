import type { Options } from "qr-code-styling";
import type { QRConfig } from "@/types/qr";

export function getQRStylingOptions(config: QRConfig): Partial<Options> {
  const backgroundColor = config.transparentBackground
    ? "transparent"
    : config.backgroundColor;

  return {
    type: "svg",
    width: config.size,
    height: config.size,
    margin: config.margin,
    data: config.value || " ",
    image: config.logo ?? undefined,
    qrOptions: {
      errorCorrectionLevel: config.errorCorrectionLevel,
    },
    dotsOptions: {
      type: config.dotStyle,
      color: config.qrColor,
    },
    cornersSquareOptions: {
      type: config.cornerSquareStyle,
      color: config.cornerSquareColor ?? config.qrColor,
    },
    cornersDotOptions: {
      type: config.cornerDotStyle,
      color: config.cornerDotColor ?? config.qrColor,
    },
    backgroundOptions: {
      color: backgroundColor,
    },
    imageOptions: {
      hideBackgroundDots: config.hideBackgroundDots ?? true,
      imageSize: config.logoSize ?? 0.22,
      margin: config.logoMargin ?? 6,
    },
  };
}

export async function createQRCodeStyling(config: QRConfig) {
  const QRCodeStyling = (await import("qr-code-styling")).default;
  return new QRCodeStyling(getQRStylingOptions(config));
}
