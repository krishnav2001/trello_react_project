// src/pages/BoardsDetailsPage.tsx
import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Button, Input, Spin, Typography, message } from "antd";
import { Helmet } from "react-helmet-async";
import { getBoardById } from "../api/boards";
import { getListsByBoard, createList, archiveList } from "../api/lists";
import { getCardsByBoard, createCard, deleteCard } from "../api/cards";
import { resolveBoardGradient } from "../utils/boardGradients";
import ListColumn from "../components/ListColumn";
import CardDetailModal from "../components/CardDetailModal";
import {
  setBoardLoading,
  setBoardDetails,
  addList,
  removeList,
  addCard,
  removeCard,
  setActiveCard,
  clearActiveCard,
  clearBoardDetails,
} from "../redux/boardDetailsSlice";
import { useAppDispatch, useAppSelector } from "../redux/store";
import type { CreateCardPayload, TrelloCard, TrelloList } from "../types/trello";

export default function BoardsDetailsPage() {
  const { boardId } = useParams<{ boardId: string }>();
  const dispatch = useAppDispatch();

  const board = useAppSelector((state) => state.boardDetails.board);
  const lists = useAppSelector((state) => state.boardDetails.lists);
  const cardsByList = useAppSelector((state) => state.boardDetails.cardsByList);
  const activeCard = useAppSelector((state) => state.boardDetails.activeCard);
  const loading = useAppSelector((state) => state.boardDetails.loading);
  const savedGradient = useAppSelector((state) =>
    boardId ? state.boards?.savedGradients?.[boardId] : undefined,
  );

  const [isAddingList, setIsAddingList] = useState(false);
  const [newListTitle, setNewListTitle] = useState("");
  const [creatingList, setCreatingList] = useState(false);

  useEffect(() => {
    if (!boardId) return;
    const currentBoardId = boardId;
    let active = true;

    async function loadBoardData() {
      dispatch(setBoardLoading(true));
      try {
        const [boardData, listsData, cardsData] = await Promise.all([
          getBoardById(currentBoardId),
          getListsByBoard(currentBoardId),
          getCardsByBoard(currentBoardId),
        ]);
        if (!active) return;

        const safeBoard = boardData ?? null;
        const safeLists: TrelloList[] = Array.isArray(listsData)
          ? listsData.filter((l): l is TrelloList => Boolean(l && l.id))
          : [];
        const safeCards: TrelloCard[] = Array.isArray(cardsData)
          ? cardsData.filter((c): c is TrelloCard => Boolean(c))
          : [];

        const groupedCards: Record<string, TrelloCard[]> = {};
        for (const list of safeLists) {
          groupedCards[list.id] = [];
        }
        for (const card of safeCards) {
          if (card?.idList) {
            groupedCards[card.idList] = groupedCards[card.idList] || [];
            groupedCards[card.idList].push(card);
          }
        }

        dispatch(
          setBoardDetails({
            board: safeBoard,
            lists: safeLists,
            cardsByList: groupedCards,
          }),
        );
      } catch {
        if (active) {
          dispatch(setBoardLoading(false));
          message.error("Failed to load board details, lists, or cards.");
        }
      }
    }

    loadBoardData();
    return () => {
      active = false;
      dispatch(clearBoardDetails());
    };
  }, [boardId, dispatch]);

  async function handleCreateList() {
    const trimmed = newListTitle.trim();
    if (!trimmed || !boardId) {
      message.warning("Please enter a list title.");
      return;
    }

    try {
      setCreatingList(true);
      const created = await createList({ name: trimmed, idBoard: boardId });

      if (created?.id) {
        dispatch(addList(created));
      }
      setNewListTitle("");
      setIsAddingList(false);
      message.success("List added!");
    } catch {
      message.error("Failed to create list.");
    } finally {
      setCreatingList(false);
    }
  }

  async function handleArchiveList(listId: string) {
    try {
      await archiveList(listId);
      dispatch(removeList(listId));
      message.success("List archived!");
    } catch {
      message.error("Failed to archive list.");
    }
  }

  async function handleCreateCard({ name, idList }: CreateCardPayload) {
    const createdCard = await createCard({ name, idList });

    if (createdCard?.id) {
      dispatch(addCard({ idList, card: createdCard }));
    }
    message.success("Card added!");
  }

  async function handleDeleteCard(cardId: string, idList: string) {
    try {
      await deleteCard(cardId);
      dispatch(removeCard({ idList, cardId }));
      message.success("Card deleted!");
    } catch {
      message.error("Failed to delete card.");
    }
  }

  const backgroundGradient = savedGradient || resolveBoardGradient(board);

  if (loading && !board) {
    return (
      <>
        <Helmet>
          <title>
            {board?.name ? `${board.name} | Trello` : "Board | Trello"}
          </title>
        </Helmet>
        <div className="flex min-h-[calc(100vh-52px)] items-center justify-center">
          <Spin size="large" />
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>
          {board?.name ? `${board.name} | Trello` : "Board | Trello"}
        </title>
      </Helmet>
      <div
        style={{ backgroundImage: backgroundGradient }}
        className="flex min-h-[calc(100vh-52px)] w-full flex-col"
      >
        <div className="flex items-center justify-between bg-black/20 p-2 text-white backdrop-blur-xs">
          <Typography.Title level={4} className="!m-0 !text-white">
            {board?.name || "Board"}
          </Typography.Title>
          <Link to="/boards">
            <Button size="small">Back to Boards</Button>
          </Link>
        </div>

        <div className="flex flex-1 items-start gap-4 overflow-x-auto p-2.5">
          {lists
            .filter((list) => Boolean(list && list.id))
            .map((list) => {
              const listCards = cardsByList[list.id] || [];

              return (
                <ListColumn
                  key={list.id}
                  list={list}
                  cards={listCards}
                  onCreateCard={handleCreateCard}
                  onDeleteCard={(cardId) => handleDeleteCard(cardId, list.id)}
                  onArchiveList={handleArchiveList}
                  onSelectCard={(card) => dispatch(setActiveCard(card))}
                />
              );
            })}

          <div className="w-72 shrink-0 rounded-xl bg-white/25 p-2.5 backdrop-blur-xs">
            {isAddingList ? (
              <div className="space-y-2 rounded-lg bg-gray-100 p-2.5 shadow-sm">
                <Input
                  placeholder="Enter list title..."
                  value={newListTitle}
                  onChange={(e) => setNewListTitle(e.target.value)}
                  onPressEnter={handleCreateList}
                  autoFocus
                />
                <div className="mt-2.5 flex items-center gap-2">
                  <Button
                    type="primary"
                    size="small"
                    loading={creatingList}
                    onClick={handleCreateList}
                  >
                    Add list
                  </Button>
                  <Button
                    size="small"
                    onClick={() => {
                      setIsAddingList(false);
                      setNewListTitle("");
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
                onClick={() => setIsAddingList(true)}
                className="flex items-center justify-start rounded-lg px-3 py-2 text-left text-sm font-medium text-white hover:!bg-white/15 hover:!text-white"
              >
                + Add a list
              </Button>
            )}
          </div>
        </div>

        <CardDetailModal
          card={activeCard}
          onClose={() => dispatch(clearActiveCard())}
        />
      </div>
    </>
  );
}