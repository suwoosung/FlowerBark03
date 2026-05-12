import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CommunityState {
  posts: any[];
  currentPost: any | null;
  loading: boolean;
}

const initialState: CommunityState = {
  posts: [],
  currentPost: null,
  loading: false,
};

const communitySlice = createSlice({
  name: "community",
  initialState,
  reducers: {
    setPosts: (state, action: PayloadAction<any[]>) => {
      state.posts = action.payload;
    },
    setCurrentPost: (state, action: PayloadAction<any>) => {
      state.currentPost = action.payload;
    },
  },
});

export const { setPosts, setCurrentPost } = communitySlice.actions;
export default communitySlice.reducer;