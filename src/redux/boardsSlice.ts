// src/redux/boardsSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Board } from "../types/trello";

interface BoardsState {
  items: Board[];
  savedGradients: Record<string, string>;
  loading: boolean;
}

interface AddBoardPayload {
  board?: Board | null;
  gradient?: string;
}

const initialState: BoardsState = {
  items: [],
  savedGradients: {},
  loading: false,
};

const boardsSlice = createSlice({
  name: "boards",
  initialState,
  reducers: {
    setBoardsLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setBoards(state, action: PayloadAction<Board[]>) {
      state.items = action.payload;
      state.loading = false;
    },
    setSavedGradients(state, action: PayloadAction<Record<string, string>>) {
      state.savedGradients = action.payload || {};
    },
    addBoard(state, action: PayloadAction<AddBoardPayload>) {
      const { board, gradient } = action.payload;
      if (board) {
        state.items.push(board);
        if (gradient && board.id) {
          state.savedGradients[board.id] = gradient;
        }
      }
    },
  },
});

export const { setBoardsLoading, setBoards, addBoard, setSavedGradients } =
  boardsSlice.actions;
export default boardsSlice.reducer;