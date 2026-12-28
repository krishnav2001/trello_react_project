// src/api/cards.ts
import { trelloClient } from "./client";
import type { CreateCardPayload, TrelloCard } from "../types/trello";

export async function getCardsByBoard(boardId: string): Promise<TrelloCard[]> {
  const response = await trelloClient.get<TrelloCard[]>(
    `/boards/${boardId}/cards`,
    { params: { filter: "open" } },
  );
  return response.data;
}

export async function createCard({
  name,
  idList,
}: CreateCardPayload): Promise<TrelloCard> {
  const response = await trelloClient.post<TrelloCard>("/cards", null, {
    params: { name, idList },
  });
  return response.data;
}

export async function deleteCard(cardId: string): Promise<unknown> {
  const response = await trelloClient.delete(`/cards/${cardId}`);
  return response.data;
}