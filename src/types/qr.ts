export type ErrorCorrectionLevel = "L" | "M" | "Q" | "H";
export type QRDotStyle =
  | "square"
  | "dots"
  | "rounded"
  | "extra-rounded"
  | "classy"
  | "classy-rounded";
export type QRCornerSquareStyle = "square" | "dot" | "extra-rounded";
export type QRCornerDotStyle = "square" | "dot";

export interface QRConfig {
  id: string;
  name: string;
  value: string;
  qrColor: string;
  backgroundColor: string;
  transparentBackground: boolean;
  size: number;
  margin: number;
  errorCorrectionLevel: ErrorCorrectionLevel;
  dotStyle: QRDotStyle;
  cornerSquareStyle: QRCornerSquareStyle;
  cornerDotStyle: QRCornerDotStyle;
  cornerSquareColor?: string;
  cornerDotColor?: string;
  logo?: string | null;
  logoSize?: number;
  logoMargin?: number;
  hideBackgroundDots?: boolean;
  icon?: string | null;
  createdAt: string;
  updatedAt: string;
}
