import { createSlice } from "@reduxjs/toolkit";

const boardDetailsSlice = createSlice({
  name: "boardDetails",
  initialState: {
    board: null,
    lists: [],
    cardsByList: {},
    activeCard: null,
    loading: false,
  },
  reducers: {
    setBoardLoading(state, action) {
      state.loading = action.payload;
    },
    setBoardDetails(state, action) {
      const { board, lists, cardsByList } = action.payload;
      state.board = board;
      state.lists = lists;
      state.cardsByList = cardsByList;
      state.loading = false;
    },
    addList(state, action) {
      const list = action.payload;
      state.lists.push(list);
      state.cardsByList[list.id] = [];
    },
    removeList(state, action) {
      const listId = action.payload;
      state.lists = state.lists.filter((l) => l.id !== listId);
      const removedCards = state.cardsByList[listId] || [];
      delete state.cardsByList[listId];
      if (
        state.activeCard &&
        removedCards.some((c) => c.id === state.activeCard.id)
      ) {
        state.activeCard = null;
      }
    },
    addCard(state, action) {
      const { idList, card } = action.payload;
      state.cardsByList[idList] = state.cardsByList[idList] || [];
      state.cardsByList[idList].push(card);
    },
    removeCard(state, action) {
      const { idList, cardId } = action.payload;
      state.cardsByList[idList] = (state.cardsByList[idList] || []).filter(
        (c) => c.id !== cardId,
      );
      if (state.activeCard?.id === cardId) {
        state.activeCard = null;
      }
    },
    setActiveCard(state, action) {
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
