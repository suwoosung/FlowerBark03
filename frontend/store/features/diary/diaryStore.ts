import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface DiaryState {
  diaries: any[];
  selectedDate: string | null;
}

const initialState: DiaryState = {
  diaries: [],
  selectedDate: new Date().toISOString().split('T')[0],
};

const diarySlice = createSlice({
  name: "diary",
  initialState,
  reducers: {
    addDiary: (state, action: PayloadAction<any>) => {
      state.diaries.push(action.payload);
    },
    setSelectedDate: (state, action: PayloadAction<string>) => {
      state.selectedDate = action.payload;
    },
  },
});

export const { addDiary, setSelectedDate } = diarySlice.actions;
export default diarySlice.reducer;