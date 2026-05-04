"use client";

import { useCallback, useMemo, useState } from "react";
import { createDefaultQRConfig, normalizeQRConfig } from "@/lib/qr/qrDefaults";
import { hasQRValue, isUrlLikeValue } from "@/lib/qr/qrValidation";
import type { QRConfig } from "@/types/qr";

// Owns the current QR draft state. Rendering/exporting arrives in the next phase.
export function useQRCode() {
  const [config, setConfig] = useState<QRConfig>(() => createDefaultQRConfig());

  const updateConfig = useCallback((partialConfig: Partial<QRConfig>) => {
    setConfig((currentConfig) => ({
      ...normalizeQRConfig(currentConfig),
      ...partialConfig,
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const resetConfig = useCallback(() => {
    setConfig(createDefaultQRConfig());
  }, []);

  const replaceConfig = useCallback((nextConfig: QRConfig) => {
    setConfig(normalizeQRConfig(nextConfig));
  }, []);

  const canGenerate = useMemo(() => hasQRValue(config.value), [config.value]);
  const isUrlLike = useMemo(() => isUrlLikeValue(config.value), [config.value]);

  return {
    config,
    updateConfig,
    replaceConfig,
    resetConfig,
    canGenerate,
    canDownload: canGenerate,
    isUrlLike,
  };
}
