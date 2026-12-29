// src/redux/boardDetailsSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Board, TrelloCard, TrelloList } from "../types/trello";

interface BoardDetailsState {
  board: Board | null;
  lists: TrelloList[];
  cardsByList: Record<string, TrelloCard[]>;
  activeCard: TrelloCard | null;
  loading: boolean;
}

interface SetBoardDetailsPayload {
  board: Board | null;
  lists: TrelloList[];
  cardsByList: Record<string, TrelloCard[]>;
}

interface AddCardPayload {
  idList: string;
  card: TrelloCard;
}

interface RemoveCardPayload {
  idList: string;
  cardId: string;
}

const initialState: BoardDetailsState = {
  board: null,
  lists: [],
  cardsByList: {},
  activeCard: null,
  loading: false,
};

const boardDetailsSlice = createSlice({
  name: "boardDetails",
  initialState,
  reducers: {
    setBoardLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setBoardDetails(state, action: PayloadAction<SetBoardDetailsPayload>) {
      const { board, lists, cardsByList } = action.payload;
      state.board = board;
      state.lists = lists;
      state.cardsByList = cardsByList;
      state.loading = false;
    },
    addList(state, action: PayloadAction<TrelloList>) {
      const list = action.payload;
      state.lists.push(list);
      state.cardsByList[list.id] = [];
    },
    removeList(state, action: PayloadAction<string>) {
      const listId = action.payload;
      state.lists = state.lists.filter((l) => l.id !== listId);
      const removedCards = state.cardsByList[listId] || [];
      delete state.cardsByList[listId];
      if (
        state.activeCard &&
        removedCards.some((c) => c.id === state.activeCard?.id)
      ) {
        state.activeCard = null;
      }
    },
    addCard(state, action: PayloadAction<AddCardPayload>) {
      const { idList, card } = action.payload;
      state.cardsByList[idList] = state.cardsByList[idList] || [];
      state.cardsByList[idList].push(card);
    },
    removeCard(state, action: PayloadAction<RemoveCardPayload>) {
      const { idList, cardId } = action.payload;
      state.cardsByList[idList] = (state.cardsByList[idList] || []).filter(
        (c) => c.id !== cardId,
      );
      if (state.activeCard?.id === cardId) {
        state.activeCard = null;
      }
    },
    setActiveCard(state, action: PayloadAction<TrelloCard | null>) {
      state.activeCard = action.payload;
    },
    clearActiveCard(state) {
      state.activeCard = null;
    },
    clearBoardDetails(state) {
      state.board = null;
      state.lists = [];
      state.cardsByList = {};
      state.activeCard = null;
      state.loading = false;
    },
  },
});

export const {
  setBoardLoading,
  setBoardDetails,
  addList,
  removeList,
  addCard,
  removeCard,
  setActiveCard,
  clearActiveCard,
  clearBoardDetails,
} = boardDetailsSlice.actions;
export default boardDetailsSlice.reducer;