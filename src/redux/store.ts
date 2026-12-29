// src/redux/store.ts
import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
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

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();