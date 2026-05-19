export interface UserProfile {
  uid: string;
  nickname: string;
  email: string;
  roles: string[];
  avatarUrl?: string;
  bio?: string;
  createdAt: string;
}

export interface UpdateProfileRequest {
  nickname?: string;
  avatarUrl?: string;
}
