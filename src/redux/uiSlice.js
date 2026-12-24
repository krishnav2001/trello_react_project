import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    isCreateBoardModalOpen: false,
  },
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
