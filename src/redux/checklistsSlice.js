import { createSlice } from "@reduxjs/toolkit";

const checklistsSlice = createSlice({
  name: "checklists",
  initialState: {
    items: [],
    loading: false,
  },
  reducers: {
    setChecklistsLoading(state, action) {
      state.loading = action.payload;
    },
    setChecklists(state, action) {
      state.items = action.payload;
      state.loading = false;
    },
    addChecklistToState(state, action) {
      state.items.push(action.payload);
    },
    removeChecklistFromState(state, action) {
      state.items = state.items.filter((cl) => cl.id !== action.payload);
    },
    addCheckItemToState(state, action) {
      const { idChecklist, item } = action.payload;
      const cl = state.items.find((c) => c.id === idChecklist);
      if (cl) {
        cl.checkItems = cl.checkItems || [];
        cl.checkItems.push(item);
      }
    },
    toggleCheckItemInState(state, action) {
      const { checklistId, checkItemId, nextState } = action.payload;
      const cl = state.items.find((c) => c.id === checklistId);
      const item = cl?.checkItems?.find((ci) => ci.id === checkItemId);
      if (item) item.state = nextState;
    },
    removeCheckItemFromState(state, action) {
      const { checklistId, checkItemId } = action.payload;
      const cl = state.items.find((c) => c.id === checklistId);
      if (cl) {
        cl.checkItems = (cl.checkItems || []).filter(
          (ci) => ci.id !== checkItemId,
        );
      }
    },
    resetChecklists(state) {
      state.items = [];
      state.loading = false;
    },
  },
});

export const {
  setChecklistsLoading,
  setChecklists,
  addChecklistToState,
  removeChecklistFromState,
  addCheckItemToState,
  toggleCheckItemInState,
  removeCheckItemFromState,
  resetChecklists,
} = checklistsSlice.actions;
export default checklistsSlice.reducer;
