// src/components/ListColumn.tsx
import { useState } from "react";
import { Button, Card, Input, Typography, message } from "antd";
import type {
  CreateCardPayload,
  TrelloCard,
  TrelloList,
} from "../types/trello";

interface ListColumnProps {
  list: TrelloList | null;
  cards?: TrelloCard[];
  onCreateCard: (payload: CreateCardPayload) => Promise<void> | void;
  onDeleteCard?: (cardId: string) => Promise<void> | void;
  onArchiveList: (listId: string) => Promise<void> | void;
  onSelectCard?: (card: TrelloCard) => void;
}

export default function ListColumn({
  list,
  cards = [],
  onCreateCard,
  onDeleteCard,
  onArchiveList,
  onSelectCard,
}: ListColumnProps) {
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [cardTitle, setCardTitle] = useState("");
  const [creatingCard, setCreatingCard] = useState(false);
  const [archivingList, setArchivingList] = useState(false);

  if (!list) return null;

  async function handleAddCard() {
    const trimmed = cardTitle.trim();
    if (!trimmed || !list) {
      message.warning("Please enter a card title.");
      return;
    }

    try {
      setCreatingCard(true);
      await onCreateCard({ name: trimmed, idList: list.id });
      setCardTitle("");
      setIsAddingCard(false);
    } catch {
      message.error("Failed to create card.");
    } finally {
      setCreatingCard(false);
    }
  }

  async function handleArchiveClick() {
    if (!list) return;
    try {
      setArchivingList(true);
      await onArchiveList(list.id);
    } catch {
      message.error("Failed to archive list.");
    } finally {
      setArchivingList(false);
    }
  }

  const safeCards = Array.isArray(cards) ? cards.filter(Boolean) : [];

  return (
    <Card
      size="small"
      title={
        <div className="flex items-center justify-between gap-2">
          <Typography.Text strong className="truncate text-gray-800">
            {list.name}
          </Typography.Text>
          <Button
            size="small"
            type="text"
            danger
            loading={archivingList}
            onClick={handleArchiveClick}
          >
            Archive
          </Button>
        </div>
      }
      styles={{
        header: { borderBottom: "1px solid #e5e7eb", minHeight: 40 },
        body: {
          padding: "10px",
          maxHeight: "70vh",
          overflowY: "auto",
        },
      }}
      className="w-72 shrink-0 rounded-xl border-0 bg-gray-100/95 shadow-md"
    >
      <div className="space-y-2">
        {safeCards.length === 0 ? (
          <p className="text-xs text-gray-500">No cards yet</p>
        ) : (
          safeCards.map((card) => (
            <div
              key={card.id}
              onClick={() => onSelectCard?.(card)}
              className="flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 shadow-2xs transition hover:border-blue-300"
            >
              <span className="break-words">{card.name}</span>
              <Button
                size="small"
                type="text"
                danger
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteCard?.(card.id);
                }}
              >
                Delete
              </Button>
            </div>
          ))
        )}

        {isAddingCard ? (
          <div className="space-y-2 pt-1">
            <Input
              placeholder="Enter a title for this card..."
              value={cardTitle}
              onChange={(e) => setCardTitle(e.target.value)}
              onPressEnter={handleAddCard}
              autoFocus
            />
            <div className="flex items-center gap-2 mt-2">
              <Button
                type="primary"
                size="small"
                loading={creatingCard}
                onClick={handleAddCard}
              >
                Add Card
              </Button>
              <Button
                size="small"
                disabled={creatingCard}
                onClick={() => {
                  setIsAddingCard(false);
                  setCardTitle("");
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <Button
            type="text"
            block
            onClick={() => setIsAddingCard(true)}
            className="mt-1 flex items-center justify-start rounded-lg px-2 py-1.5 text-left text-xs font-medium text-gray-600 hover:!bg-gray-200/80 hover:!text-gray-900"
          >
            + Add a card
          </Button>
        )}
      </div>
    </Card>
  );
}