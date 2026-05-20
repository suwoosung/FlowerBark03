import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Diary } from "@/types/diary";

interface DiaryState {
  diaries: Diary[];
  isLoading: boolean;
}

const initialState: DiaryState = {
  diaries: [],
  isLoading: false,
};

const diarySlice = createSlice({
  name: "diary",
  initialState,
  reducers: {
    addDiaryEntry: (state, action: PayloadAction<Diary>) => {
      state.diaries.unshift(action.payload);
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const { addDiaryEntry, setLoading } = diarySlice.actions;
export default diarySlice.reducer;
