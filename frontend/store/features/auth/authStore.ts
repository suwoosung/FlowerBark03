import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserProfile } from "@/types/user"; // 유저 타입 경로 확인 필요

interface AuthState {
  isLoggedIn: boolean;
  token: string | null;
  user: UserProfile | null;
}

// 초기 상태: 로그아웃 상태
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
     * 로그인 성공 시 상태 업데이트
     * payload에 token과 user 정보가 함께 들어온다고 가정합니다.
     */
<<<<<<< HEAD
    setAuth: (state, action: PayloadAction<{ token: string; user: UserProfile }>) => {
      state.isLoggedIn = true;
      state.token = action.payload.token;
=======
    setAuth: (state, action: PayloadAction<{ token?: string | null; user: UserProfile }>) => {
      state.isLoggedIn = true;
      state.token = action.payload.token ?? null;
>>>>>>> origin/hmh
      state.user = action.payload.user;
    },

    /**
     * 로그아웃 시 상태 초기화
     */
    logout: (state) => {
      state.isLoggedIn = false;
      state.token = null;
      state.user = null;
    },

    /**
     * 유저 정보만 업데이트 (닉네임 변경 등)
     */
    updateUser: (state, action: PayloadAction<UserProfile>) => {
      if (state.user) {
        state.user = action.payload;
      }
    },
  },
});

// useAuth.ts에서 사용할 수 있도록 액션들을 export 합니다.
export const { setAuth, logout, updateUser } = authSlice.actions;

// store.ts에서 등록할 수 있도록 reducer를 export default 합니다.
<<<<<<< HEAD
export default authSlice.reducer;
=======
export default authSlice.reducer;
>>>>>>> origin/hmh
