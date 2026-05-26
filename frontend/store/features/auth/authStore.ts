import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// 🔄 [수정] 백엔드 AuthDto.User 규격과 1:1 완벽 동기화
export interface UserProfile {
  id: number;           // 🔑 [추가] DB: USER_NO (고유 식별 고유 PK 번호)
  userId: string;       // DB: USER_ID (로그인 아이디)
  name: string;         // 🔄 [수정] DB: USER_NAME (백엔드 AuthDto.User의 name 필드와 매핑)
  nickname: string;     // DB: USER_NAME 기반 화면 노출용 별명 필드
  email: string | null; // DB: EMAIL
  roleId: number;       // 👑 DB 권한 ID (1: 일반유저, 2: 관리자)
  userStatus?: string;  // DB: USER_STATUS
}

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
     * payload에 token과 user 정보가 함께 들어옵니다.
     */
    setAuth: (state, action: PayloadAction<{ token?: string | null; user: UserProfile }>) => {
      state.isLoggedIn = true;
      state.token = action.payload.token ?? null;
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
export default authSlice.reducer;