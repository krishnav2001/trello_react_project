// src/api/lists.ts
import { trelloClient } from "./client";
import type { CreateListPayload, TrelloList } from "../types/trello";

export async function getListsByBoard(boardId: string): Promise<TrelloList[]> {
  const response = await trelloClient.get<TrelloList[]>(
    `/boards/${boardId}/lists`,
    { params: { filter: "open" } },
  );
  return response.data;
}

export async function createList({
  name,
  idBoard,
}: CreateListPayload): Promise<TrelloList> {
  const response = await trelloClient.post<TrelloList>("/lists", null, {
    params: { name, idBoard },
  });
  return response.data;
}

export async function archiveList(listId: string): Promise<TrelloList> {
  const response = await trelloClient.put<TrelloList>(
    `/lists/${listId}/closed`,
    null,
    { params: { value: true } },
  );
  return response.data;
}