export type CheckItemState = "complete" | "incomplete";

export interface BoardPrefs {
  backgroundColor?: string;
}

export interface Board {
  id: string;
  name: string;
  prefs?: BoardPrefs;
}

export interface TrelloList {
  id: string;
  name: string;
  idBoard: string;
  closed?: boolean;
}

export interface TrelloCard {
  id: string;
  name: string;
  idList: string;
  idBoard?: string;
  desc?: string;
}

export interface CheckItem {
  id: string;
  name: string;
  state: CheckItemState;
  idChecklist?: string;
}

export interface Checklist {
  id: string;
  name: string;
  idCard: string;
  checkItems: CheckItem[];
}

export interface BoardGradientOption {
  id: string;
  name?: string;
  trelloColor: string;
  gradient: string;
}

export interface CreateBoardPayload {
  name: string;
  prefs_backgroundColor?: string;
}

export interface CreateCardPayload {
  name: string;
  idList: string;
}

export interface CreateListPayload {
  name: string;
  idBoard: string;
}

export interface CreateChecklistPayload {
  idCard: string;
  name: string;
}

export interface CreateCheckItemPayload {
  idChecklist: string;
  name: string;
}

export interface UpdateCheckItemStatePayload {
  idCard: string;
  idCheckItem: string;
  state: CheckItemState;
}