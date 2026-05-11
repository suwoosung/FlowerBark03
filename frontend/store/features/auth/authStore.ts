import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// 1. 상태의 타입을 정의합니다.
interface AuthState {
  token: string | null;
  isLoggedIn: boolean;
  user: any | null;
}

// 2. 초기값을 설정합니다.
const initialState: AuthState = {
  token: null,
  isLoggedIn: false,
  user: null,
};

// 3. 슬라이스를 생성합니다.
export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // 로그인 처리 액션
    setCredentials: (state, action: PayloadAction<{ token: string; user: any }>) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.isLoggedIn = true;
    },
    // 로그아웃 처리 액션
    logOut: (state) => {
      state.token = null;
      state.user = null;
      state.isLoggedIn = false;
    },
  },
});

// 4. 액션과 리듀서를 export 합니다.
export const { setCredentials, logOut } = authSlice.actions;
export default authSlice.reducer; // 이 줄이 있어야 store.ts에서 인식합니다.