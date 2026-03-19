export type UserRole = "guest" | "user" | "owner" | "admin";

export interface User {
  id: string;
  username: string;
  displayName: string;
  email: string;
  avatarUrl: string;
  country: string;
  role: UserRole;
  verified: boolean;
  joinedAt: string;
  favoriteServerIds: string[];
}
