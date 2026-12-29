// src/redux/uiSlice.ts
import { createSlice } from "@reduxjs/toolkit";

interface UiState {
  isCreateBoardModalOpen: boolean;
}

const initialState: UiState = {
  isCreateBoardModalOpen: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openCreateBoardModal(state) {
      state.isCreateBoardModalOpen = true;
    },
    closeCreateBoardModal(state) {
      state.isCreateBoardModalOpen = false;
    },
  },
});

export const { openCreateBoardModal, closeCreateBoardModal } = uiSlice.actions;
export default uiSlice.reducer;