import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./features/auth/authStore";
import communityReducer from "./features/community/communityStore";
import diaryReducer from "./features/diary/diaryStore";
import gameReducer from "./features/game/gameSessionStore";

export const makeStore = () => {
  return configureStore({
    reducer: {
      auth: authReducer,
      community: communityReducer,
      diary: diaryReducer,
      game: gameReducer,
      // user: userReducer,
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