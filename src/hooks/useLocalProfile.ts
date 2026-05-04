"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  clearLocalProfile,
  getLocalProfile,
  LOCAL_PROFILE_CHANGED_EVENT,
  saveLocalProfile,
} from "@/lib/storage/profileStorage";
import { createId } from "@/lib/utils/id";
import type { LocalProfile, UserMode } from "@/types/user";

const DEFAULT_LOCAL_PROFILE_NAME = "Guest Creator";

export function useLocalProfile() {
  const [profile, setProfile] = useState<LocalProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = useCallback(() => {
    setProfile(getLocalProfile());
    setLoading(false);
  }, []);

  useEffect(() => {
    let isMounted = true;

    queueMicrotask(() => {
      if (isMounted) {
        refreshProfile();
      }
    });

    function handleProfileChange() {
      refreshProfile();
    }

    window.addEventListener(LOCAL_PROFILE_CHANGED_EVENT, handleProfileChange);
    window.addEventListener("storage", handleProfileChange);

    return () => {
      isMounted = false;
      window.removeEventListener(LOCAL_PROFILE_CHANGED_EVENT, handleProfileChange);
      window.removeEventListener("storage", handleProfileChange);
    };
  }, [refreshProfile]);

  const signInLocal = useCallback(
    (name?: string) => {
      const timestamp = new Date().toISOString();
      const nextProfile: LocalProfile = {
        id: createId("profile"),
        name: name?.trim() || DEFAULT_LOCAL_PROFILE_NAME,
        isLocalOnly: true,
        createdAt: timestamp,
      };
      const didSave = saveLocalProfile(nextProfile);

      if (didSave) {
        refreshProfile();
      }

      return didSave;
    },
    [refreshProfile],
  );

  const signOutLocal = useCallback(() => {
    const didClear = clearLocalProfile();

    if (didClear) {
      refreshProfile();
    }

    return didClear;
  }, [refreshProfile]);

  const isSignedInLocally = profile !== null;
  const userMode: UserMode = isSignedInLocally ? "local-profile" : "anonymous";
  const createdAt = profile?.createdAt ?? null;

  return useMemo(
    () => ({
      profile,
      userMode,
      isSignedInLocally,
      signInLocal,
      signOutLocal,
      loading,
      createdAt,
    }),
    [
      createdAt,
      isSignedInLocally,
      loading,
      profile,
      signInLocal,
      signOutLocal,
      userMode,
    ],
  );
}
