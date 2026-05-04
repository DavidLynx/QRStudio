"use client";

import { useState } from "react";
import { Button } from "@/components/ui";
import { useLanguage } from "@/hooks/useLanguage";
import { useLocalProfile } from "@/hooks/useLocalProfile";
import { ProfilePanel } from "./ProfilePanel";
import { SignInModal } from "./SignInModal";

export function AccountButton() {
  const { t } = useLanguage();
  const { isSignedInLocally, loading, profile, signInLocal, signOutLocal } = useLocalProfile();
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <div className="relative">
      {isSignedInLocally && profile ? (
        <Button
          aria-label={t.account.openProfile}
          onClick={() => setIsProfileOpen((currentValue) => !currentValue)}
          type="button"
          variant="secondary"
        >
          {profile.name}
        </Button>
      ) : (
        <Button
          disabled={loading}
          onClick={() => setIsSignInOpen(true)}
          type="button"
          variant="secondary"
        >
          {t.account.signIn}
        </Button>
      )}

      {isSignInOpen ? (
        <SignInModal onClose={() => setIsSignInOpen(false)} onSignIn={signInLocal} />
      ) : null}

      {isProfileOpen && profile ? (
        <ProfilePanel
          onClose={() => setIsProfileOpen(false)}
          onSignOut={() => {
            signOutLocal();
            setIsProfileOpen(false);
          }}
          profile={profile}
        />
      ) : null}
    </div>
  );
}
