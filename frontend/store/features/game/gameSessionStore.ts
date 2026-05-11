import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface GameState {
  roomId: string | null;
  players: any[];
  gameStatus: 'LOBBY' | 'START' | 'END';
}

const initialState: GameState = {
  roomId: null,
  players: [],
  gameStatus: 'LOBBY',
};

const gameSessionSlice = createSlice({
  name: "game",
  initialState,
  reducers: {
    setRoomInfo: (state, action: PayloadAction<{ roomId: string; players: any[] }>) => {
      state.roomId = action.payload.roomId;
      state.players = action.payload.players;
    },
    updateGameStatus: (state, action: PayloadAction<'LOBBY' | 'START' | 'END'>) => {
      state.gameStatus = action.payload;
    },
  },
});

export const { setRoomInfo, updateGameStatus } = gameSessionSlice.actions;
export default gameSessionSlice.reducer;