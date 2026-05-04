export interface LocalProfile {
  id: string;
  name: string;
  email?: string;
  avatarUrl?: string;
  isLocalOnly: true;
  createdAt: string;
}

export type UserMode = "anonymous" | "local-profile";

export type UserSessionState = UserMode;

export type UserProfile = {
  id: string;
  name: string;
  email?: string;
  avatarUrl?: string;
  state: UserSessionState;
};
