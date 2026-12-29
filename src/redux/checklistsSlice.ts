// src/redux/checklistsSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CheckItem, CheckItemState, Checklist } from "../types/trello";

interface ChecklistsState {
  items: Checklist[];
  loading: boolean;
}

interface AddCheckItemPayload {
  idChecklist: string;
  item: CheckItem;
}

interface ToggleCheckItemPayload {
  checklistId: string;
  checkItemId: string;
  nextState: CheckItemState;
}

interface RemoveCheckItemPayload {
  checklistId: string;
  checkItemId: string;
}

const initialState: ChecklistsState = {
  items: [],
  loading: false,
};

const checklistsSlice = createSlice({
  name: "checklists",
  initialState,
  reducers: {
    setChecklistsLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setChecklists(state, action: PayloadAction<Checklist[]>) {
      state.items = action.payload;
      state.loading = false;
    },
    addChecklistToState(state, action: PayloadAction<Checklist>) {
      state.items.push(action.payload);
    },
    removeChecklistFromState(state, action: PayloadAction<string>) {
      state.items = state.items.filter((cl) => cl.id !== action.payload);
    },
    addCheckItemToState(state, action: PayloadAction<AddCheckItemPayload>) {
      const { idChecklist, item } = action.payload;
      const cl = state.items.find((c) => c.id === idChecklist);
      if (cl) {
        cl.checkItems = cl.checkItems || [];
        cl.checkItems.push(item);
      }
    },
    toggleCheckItemInState(
      state,
      action: PayloadAction<ToggleCheckItemPayload>,
    ) {
      const { checklistId, checkItemId, nextState } = action.payload;
      const cl = state.items.find((c) => c.id === checklistId);
      const item = cl?.checkItems?.find((ci) => ci.id === checkItemId);
      if (item) item.state = nextState;
    },
    removeCheckItemFromState(
      state,
      action: PayloadAction<RemoveCheckItemPayload>,
    ) {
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