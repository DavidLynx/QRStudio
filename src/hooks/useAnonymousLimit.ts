"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ANONYMOUS_USAGE_CHANGED_EVENT,
  getAnonymousUsage,
  getRemainingAnonymousCreations,
  incrementAnonymousUsage,
  resetAnonymousUsage,
} from "@/lib/storage/anonymousUsageStorage";
import { ANONYMOUS_CREATION_LIMIT } from "@/lib/storage/storageKeys";

// Tracks the browser-only anonymous creation limit.
export function useAnonymousLimit() {
  const limit = ANONYMOUS_CREATION_LIMIT;
  const [used, setUsed] = useState(0);

  const refreshUsage = useCallback(() => {
    setUsed(getAnonymousUsage());
  }, []);

  useEffect(() => {
    let isMounted = true;

    queueMicrotask(() => {
      if (isMounted) {
        refreshUsage();
      }
    });

    function handleUsageChange() {
      refreshUsage();
    }

    window.addEventListener(ANONYMOUS_USAGE_CHANGED_EVENT, handleUsageChange);
    window.addEventListener("storage", handleUsageChange);

    return () => {
      isMounted = false;
      window.removeEventListener(ANONYMOUS_USAGE_CHANGED_EVENT, handleUsageChange);
      window.removeEventListener("storage", handleUsageChange);
    };
  }, [refreshUsage]);

  const remaining = Math.max(limit - used, 0);
  const canCreate = remaining > 0;
  const isLimitReached = !canCreate;

  const registerCreation = useCallback(() => {
    const nextUsed = incrementAnonymousUsage();
    setUsed(nextUsed);
    return nextUsed < limit;
  }, [limit]);

  const resetUsageIfSignedIn = useCallback(
    (isSignedIn: boolean) => {
      if (!isSignedIn) {
        return false;
      }

      const didReset = resetAnonymousUsage();

      if (didReset) {
        setUsed(0);
      }

      return didReset;
    },
    [],
  );

  return useMemo(
    () => ({
      limit,
      used,
      remaining,
      canCreate,
      registerCreation,
      resetUsageIfSignedIn,
      isLimitReached,
      getRemaining: () => getRemainingAnonymousCreations(limit),
    }),
    [
      canCreate,
      isLimitReached,
      limit,
      registerCreation,
      remaining,
      resetUsageIfSignedIn,
      used,
    ],
  );
}
