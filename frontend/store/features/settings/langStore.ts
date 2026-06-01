// features/settings/langStore.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface LangState {
  lang: "ko" | "jp";
}

// 초기값 설정 시 localStorage 확인 (클라이언트 사이드 안전장치)
const getInitialLang = (): "ko" | "jp" => {
  if (typeof window !== "undefined") {
    const savedLang = localStorage.getItem("lang");
    if (savedLang === "ko" || savedLang === "jp") {
      return savedLang;
    }

    const preferredLang = localStorage.getItem("preferred_lang");
    return preferredLang === "JP" ? "jp" : "ko";
  }
  return "ko";
};

const initialState: LangState = {
  lang: getInitialLang(),
};

const langSlice = createSlice({
  name: "lang",
  initialState,
  reducers: {
    setLang: (state, action: PayloadAction<"ko" | "jp">) => {
      state.lang = action.payload;
      if (typeof window !== "undefined") {
        localStorage.setItem("lang", action.payload);
      }
    },
    initLang: (state, action: PayloadAction<"ko" | "jp">) => {
      state.lang = action.payload;
    },
  },
});

export const { setLang, initLang } = langSlice.actions;
export default langSlice.reducer; // store.ts에서 사용할 리듀서