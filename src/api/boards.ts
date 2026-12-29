// src/api/boards.ts
import { trelloClient } from "./client";
import type { Board, CreateBoardPayload } from "../types/trello";

export async function getBoards(): Promise<Board[]> {
  const response = await trelloClient.get<Board[]>("/members/me/boards", {
    params: { filter: "open" },
  });
  return response.data;
}

export async function getBoardById(boardId: string): Promise<Board> {
  const response = await trelloClient.get<Board>(`/boards/${boardId}`);
  return response.data;
}

export async function createBoard({
  name,
  prefs_backgroundColor = "blue",
}: CreateBoardPayload): Promise<Board> {
  const response = await trelloClient.post<Board>("/boards", null, {
    params: { name, prefs_backgroundColor },
  });
  return response.data;
}