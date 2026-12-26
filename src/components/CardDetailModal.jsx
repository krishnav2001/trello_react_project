import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Button,
  Checkbox,
  Input,
  Modal,
  Space,
  Spin,
  Typography,
  message,
} from "antd";
import {
  getChecklistsByCard,
  createChecklist,
  deleteChecklist,
  createCheckItem,
  deleteCheckItem,
  updateCheckItemState,
} from "../api/checklists";
import {
  setChecklistsLoading,
  setChecklists,
  addChecklistToState,
  removeChecklistFromState,
  addCheckItemToState,
  toggleCheckItemInState,
  removeCheckItemFromState,
  resetChecklists,
} from "../redux/checklistsSlice";

export default function CardDetailModal({ card, onClose }) {
  const dispatch = useDispatch();
  const checklists = useSelector((state) => state.checklists.items);
  const loading = useSelector((state) => state.checklists.loading);
  const [checklistTitle, setChecklistTitle] = useState("");
  const [newItemTitles, setNewItemTitles] = useState({});

  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!card?.id) return;

    let active = true;
    async function load() {
      try {
        dispatch(setChecklistsLoading(true));
        const data = await getChecklistsByCard(card.id);

        if (active)
          dispatch(
            setChecklists(Array.isArray(data) ? data.filter(Boolean) : []),
          );
      } catch {
        message.error("Failed to load checklists.");
        if (active) dispatch(setChecklistsLoading(false));
      }
    }
    load();
    return () => {
      active = false;
      dispatch(resetChecklists());
    };
  }, [card?.id, dispatch]);

  async function handleAddChecklist() {
    const trimmed = checklistTitle.trim();
    if (!trimmed || !card?.id) return;

    try {
      setSubmitting(true);
      const created = await createChecklist({ idCard: card.id, name: trimmed });
      dispatch(
        addChecklistToState({
          ...created,
          checkItems: created.checkItems || [],
        }),
      );
      setChecklistTitle("");
    } catch {
      message.error("Failed to create checklist.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteChecklist(checklistId) {
    try {
      setSubmitting(true);
      await deleteChecklist(checklistId);
      dispatch(removeChecklistFromState(checklistId));
    } catch {
      message.error("Failed to delete checklist.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleAddCheckItem(checklistId) {
    const trimmed = (newItemTitles[checklistId] || "").trim();
    if (!trimmed) return;

    try {
      setSubmitting(true);
      const createdItem = await createCheckItem({
        idChecklist: checklistId,
        name: trimmed,
      });
      dispatch(
        addCheckItemToState({ idChecklist: checklistId, item: createdItem }),
      );
      setNewItemTitles((prev) => ({ ...prev, [checklistId]: "" }));
    } catch {
      message.error("Failed to add checkitem.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggleCheckItem(checklistId, item) {
    const nextState = item.state === "complete" ? "incomplete" : "complete";

    try {
      setSubmitting(true);
      await updateCheckItemState({
        idCard: card.id,
        idCheckItem: item.id,
        state: nextState,
      });
      dispatch(
        toggleCheckItemInState({
          checklistId,
          checkItemId: item.id,
          nextState,
        }),
      );
    } catch {
      message.error("Failed to update checkitem state.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteCheckItem(checklistId, checkItemId) {
    try {
      setSubmitting(true);
      await deleteCheckItem(checklistId, checkItemId);
      dispatch(removeCheckItemFromState({ checklistId, checkItemId }));
    } catch {
      message.error("Failed to remove checkitem.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Modal
      open={Boolean(card)}
      title={card?.name || "Card Details"}
      onCancel={onClose}
      footer={null}
      destroyOnHidden
    >
      {loading ? (
        <Spin />
      ) : (
        <Space orientation="vertical" className="w-full" size="middle">
          <Space.Compact className="w-full">
            <Input
              placeholder="New checklist title..."
              value={checklistTitle}
              onChange={(e) => setChecklistTitle(e.target.value)}
              onPressEnter={handleAddChecklist}
              disabled={submitting}
            />
            <Button
              type="primary"
              loading={submitting}
              onClick={handleAddChecklist}
            >
              Add Checklist
            </Button>
          </Space.Compact>

          {checklists.map((cl) => (
            <div key={cl.id} className="rounded-lg border border-gray-200 p-3">
              <div className="mb-2 flex items-center justify-between">
                <Typography.Text strong>{cl.name}</Typography.Text>
                <Button
                  size="small"
                  danger
                  disabled={submitting}
                  onClick={() => handleDeleteChecklist(cl.id)}
                >
                  Delete
                </Button>
              </div>

              <div className="space-y-1.5">
                {(cl.checkItems || []).map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between"
                  >
                    <Checkbox
                      checked={item.state === "complete"}
                      disabled={submitting}
                      onChange={() => handleToggleCheckItem(cl.id, item)}
                    >
                      <span
                        className={
                          item.state === "complete"
                            ? "line-through text-gray-400"
                            : ""
                        }
                      >
                        {item.name}
                      </span>
                    </Checkbox>
                    <Button
                      size="small"
                      type="text"
                      danger
                      disabled={submitting}
                      onClick={() => handleDeleteCheckItem(cl.id, item.id)}
                    >
                      Remove
                    </Button>
                  </div>
                ))}
              </div>

              <Space.Compact className="mt-3 w-full">
                <Input
                  size="small"
                  placeholder="Add checkitem..."
                  value={newItemTitles[cl.id] || ""}
                  disabled={submitting}
                  onChange={(e) =>
                    setNewItemTitles((prev) => ({
                      ...prev,
                      [cl.id]: e.target.value,
                    }))
                  }
                  onPressEnter={() => handleAddCheckItem(cl.id)}
                />
                <Button
                  size="small"
                  disabled={submitting}
                  onClick={() => handleAddCheckItem(cl.id)}
                >
                  Add Item
                </Button>
              </Space.Compact>
            </div>
          ))}
        </Space>
      )}
    </Modal>
  );
}
