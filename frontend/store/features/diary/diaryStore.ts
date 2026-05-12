import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface DiaryState {
  diaries: any[];
  selectedDate: string | null;
  isLoading: boolean; // 1. 로딩 상태 타입 추가
}

const initialState: DiaryState = {
  diaries: [],
  selectedDate: new Date().toISOString().split('T')[0],
  isLoading: false, // 2. 초기값 설정
};

const diarySlice = createSlice({
  name: "diary",
  initialState,
  reducers: {
    // 3. useDiary에서 호출하는 이름인 'addDiaryEntry'로 변경하거나 
    // 혹은 useDiary의 코드를 'addDiary'로 맞춰야 합니다. (여기서는 추가)
    addDiaryEntry: (state, action: PayloadAction<any>) => {
      state.diaries.unshift(action.payload); // 최신글이 위로 오게 unshift 사용
    },
    // 4. 요청하신 'setLoading' 리듀서 추가
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setSelectedDate: (state, action: PayloadAction<string>) => {
      state.selectedDate = action.payload;
    },
  },
});

// 5. 외부에서 쓸 수 있도록 모두 export 하세요.
export const { addDiaryEntry, setLoading, setSelectedDate } = diarySlice.actions;
export default diarySlice.reducer;