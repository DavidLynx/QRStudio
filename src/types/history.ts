import type { QRConfig } from "./qr";

export interface QRCreationRecord {
  id: string;
  name: string;
  config: QRConfig;
  createdAt: string;
  updatedAt: string;
}

export interface QRHistoryState {
  records: QRCreationRecord[];
  total: number;
}

export type QRCreation = QRCreationRecord;
