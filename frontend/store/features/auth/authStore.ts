import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// 🔄 백엔드 AuthDto.User 규격과 동기화
export interface UserProfile {

  id: number;              // USER_NO
  userId: string;          // USER_ID

  name: string;            // USER_NAME
  nickname: string;        // 화면 표시용 닉네임

  email: string | null;    // EMAIL

  phone?: string | null;   // PHONE

  roleId: number;          // 권한 ID

  roles?: string[];        // 권한 문자열 목록 (ROLE_ADMIN 등)

  userStatus?: string;     // USER_STATUS

}

interface AuthState {

  isLoggedIn: boolean;

  token: string | null;

  user: UserProfile | null;

}

// 초기 상태
const initialState: AuthState = {

  isLoggedIn: false,

  token: null,

  user: null,

};

const authSlice = createSlice({

  name: "auth",

  initialState,

  reducers: {

    /**
     * 로그인 성공
     */
    setAuth: (
      state,
      action: PayloadAction<{
        token?: string | null;
        user: UserProfile;
      }>
    ) => {

      state.isLoggedIn = true;

      state.token = action.payload.token ?? null;

      state.user = action.payload.user;

    },

    /**
     * 로그아웃
     */
    logout: (state) => {

      state.isLoggedIn = false;

      state.token = null;

      state.user = null;

    },

    /**
     * 유저 정보 수정
     */
    updateUser: (
      state,
      action: PayloadAction<Partial<UserProfile>>
    ) => {

      if (state.user) {

        state.user = {
          ...state.user,
          ...action.payload,
        };

      }
    },
  },
});

// 액션 export
export const {
  setAuth,
  logout,
  updateUser,
} = authSlice.actions;

// reducer export
export default authSlice.reducer;