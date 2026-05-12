// store.ts
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./features/auth/authStore";
import communityReducer from "./features/community/communityStore";
import diaryReducer from "./features/diary/diaryStore";
import gameReducer from "./features/game/gameSessionStore";
import langReducer from "./features/settings/langStore"; // 추가
import userReducer from "./features/user/userInfoStore"; // 추가 (파일명 기준)

export const makeStore = () => {
  return configureStore({
    reducer: {
      auth: authReducer,
      community: communityReducer,
      diary: diaryReducer,
      game: gameReducer,
      user: userReducer,      // 연결
      settings: langReducer,  // 연결
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false,
      }),
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];