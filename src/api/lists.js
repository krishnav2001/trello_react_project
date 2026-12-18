import { trelloClient } from "./client";

export async function getListsByBoard(boardId) {
  const response = await trelloClient.get(`/boards/${boardId}/lists`, {
    params: { filter: "open" },
  });
  return response.data;
}

export async function createList({ name, idBoard }) {
  const response = await trelloClient.post("/lists", null, {
    params: { name, idBoard },
  });

  return response.data;
}

export async function archiveList(listId) {
  const response = await trelloClient.put(`/lists/${listId}/closed`, null, {
    params: { value: true },
  });
  return response.data;
}
