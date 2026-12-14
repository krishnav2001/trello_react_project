import { trelloClient } from "./client";

export async function getBoards() {
  const response = await trelloClient.get("/members/me/boards", {
    params: { filter: "open" },
  });
  return response.data;
}

export async function getBoardById(boardId) {
  const response = await trelloClient.get(`/boards/${boardId}`);
  return response.data;
}

export async function createBoard({ name, prefs_backgroundColor = "blue" }) {
  const response = await trelloClient.post("/boards", null, {
    params: { name, prefs_backgroundColor },
  });
  return response.data;
}
