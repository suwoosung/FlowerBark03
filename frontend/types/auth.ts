export interface UserProfile {

  id: string;

  email: string;

  name?: string;

  nickname?: string;

  phone?: string;

  roleId?: number;

}

export interface UserAuth {

  isLoggedIn: boolean;

  accessToken: string | null;

  refreshToken: string | null;

}

export interface LoginResponse {

  user: UserProfile;

  token: string;

}