import { createSlice } from "@reduxjs/toolkit";

const boardsSlice = createSlice({
  name: "boards",
  initialState: {
    items: [],
    savedGradients: {},
    loading: false,
  },
  reducers: {
    setBoardsLoading(state, action) {
      state.loading = action.payload;
    },
    setBoards(state, action) {
      state.items = action.payload;
      state.loading = false;
    },
    setSavedGradients(state, action) {
      state.savedGradients = action.payload || {};
    },
    addBoard(state, action) {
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
