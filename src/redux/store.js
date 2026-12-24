import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "./uiSlice";
import boardsReducer from "./boardsSlice";
import boardDetailsReducer from "./boardDetailsSlice";
import checklistsReducer from "./checklistsSlice";

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    boards: boardsReducer,
    boardDetails: boardDetailsReducer,
    checklists: checklistsReducer,
  },
});
