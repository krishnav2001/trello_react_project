import { trelloClient } from "./client";

export async function getChecklistsByCard(cardId) {
  const response = await trelloClient.get(`/cards/${cardId}/checklists`);
  return response.data;
}

export async function createChecklist({ idCard, name }) {
  const response = await trelloClient.post("/checklists", null, {
    params: { idCard, name },
  });
  return response.data;
}

export async function deleteChecklist(checklistId) {
  const response = await trelloClient.delete(`/checklists/${checklistId}`);
  return response.data;
}

export async function createCheckItem({ idChecklist, name }) {
  const response = await trelloClient.post(
    `/checklists/${idChecklist}/checkItems`,
    null,
    { params: { name } },
  );
  return response.data;
}

export async function deleteCheckItem(checklistId, checkItemId) {
  const response = await trelloClient.delete(
    `/checklists/${checklistId}/checkItems/${checkItemId}`,
  );
  return response.data;
}

export async function updateCheckItemState({ idCard, idCheckItem, state }) {
  const response = await trelloClient.put(
    `/cards/${idCard}/checkItem/${idCheckItem}`,
    null,
    { params: { state } },
  );
  return response.data;
}
