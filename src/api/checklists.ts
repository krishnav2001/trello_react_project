// src/api/checklists.ts
import { trelloClient } from "./client";
import type {
  CheckItem,
  Checklist,
  CreateCheckItemPayload,
  CreateChecklistPayload,
  UpdateCheckItemStatePayload,
} from "../types/trello";

export async function getChecklistsByCard(
  cardId: string,
): Promise<Checklist[]> {
  const response = await trelloClient.get<Checklist[]>(
    `/cards/${cardId}/checklists`,
  );
  return response.data;
}

export async function createChecklist({
  idCard,
  name,
}: CreateChecklistPayload): Promise<Checklist> {
  const response = await trelloClient.post<Checklist>("/checklists", null, {
    params: { idCard, name },
  });
  return response.data;
}

export async function deleteChecklist(checklistId: string): Promise<unknown> {
  const response = await trelloClient.delete(`/checklists/${checklistId}`);
  return response.data;
}

export async function createCheckItem({
  idChecklist,
  name,
}: CreateCheckItemPayload): Promise<CheckItem> {
  const response = await trelloClient.post<CheckItem>(
    `/checklists/${idChecklist}/checkItems`,
    null,
    { params: { name } },
  );
  return response.data;
}

export async function deleteCheckItem(
  checklistId: string,
  checkItemId: string,
): Promise<unknown> {
  const response = await trelloClient.delete(
    `/checklists/${checklistId}/checkItems/${checkItemId}`,
  );
  return response.data;
}

export async function updateCheckItemState({
  idCard,
  idCheckItem,
  state,
}: UpdateCheckItemStatePayload): Promise<CheckItem> {
  const response = await trelloClient.put<CheckItem>(
    `/cards/${idCard}/checkItem/${idCheckItem}`,
    null,
    { params: { state } },
  );
  return response.data;
}