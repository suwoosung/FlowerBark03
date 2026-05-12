import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserState {
  profile: {
    nickname: string;
    email: string;
    avatarUrl?: string;
  } | null;
}

const initialState: UserState = {
  profile: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    updateProfile: (state, action: PayloadAction<any>) => {
      state.profile = { ...state.profile, ...action.payload };
    },
  },
});

export const { updateProfile } = userSlice.actions;
export default userSlice.reducer;