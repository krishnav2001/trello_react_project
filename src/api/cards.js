import { trelloClient } from "./client";

export async function getCardsByBoard(boardId) {
  const response = await trelloClient.get(`/boards/${boardId}/cards`, {
    params: { filter: "open" },
  });

  return response.data;
}

export async function createCard({ name, idList }) {
  const response = await trelloClient.post("/cards", null, {
    params: { name, idList },
  });

  return response.data;
}

export async function deleteCard(cardId) {
  const response = await trelloClient.delete(`/cards/${cardId}`);
  return response.data;
}
