import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Button, Input, Spin, Typography, message } from "antd";
import { getBoardById } from "../api/boards";
import { getListsByBoard, createList, archiveList } from "../api/lists";
import { Helmet } from "react-helmet-async";
import { getCardsByBoard, createCard, deleteCard } from "../api/cards";
import { resolveBoardGradient } from "../utils/boardGradients";
import ListColumn from "../components/ListColumn";
import CardDetailModal from "../components/CardDetailModal";

export default function BoardsDetailsPage() {
  const { boardId } = useParams();
  const [board, setBoard] = useState(null);
  const [lists, setLists] = useState([]);
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isAddingList, setIsAddingList] = useState(false);
  const [newListTitle, setNewListTitle] = useState("");
  const [creatingList, setCreatingList] = useState(false);
  const [activeCard, setActiveCard] = useState(null);

  useEffect(() => {
    async function loadBoardData() {
      try {
        setLoading(true);
        const [boardData, listsData, cardsData] = await Promise.all([
          getBoardById(boardId),
          getListsByBoard(boardId),
          getCardsByBoard(boardId),
        ]);
        setBoard(boardData ?? null);

        setLists(Array.isArray(listsData) ? listsData.filter(Boolean) : []);
        setCards(Array.isArray(cardsData) ? cardsData.filter(Boolean) : []);
      } catch {
        message.error("Failed to load board details, lists, or cards.");
      } finally {
        setLoading(false);
      }
    }

    if (boardId) {
      loadBoardData();
    }
  }, [boardId]);

  async function handleCreateList() {
    const trimmed = newListTitle.trim();
    if (!trimmed) {
      message.warning("Please enter a list title.");
      return;
    }

    try {
      setCreatingList(true);
      const created = await createList({ name: trimmed, idBoard: boardId });

      if (created?.id) {
        setLists((prev) => [...prev, created]);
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

  async function handleArchiveList(listId) {
    await archiveList(listId);
    setLists((prev) => prev.filter((list) => list.id !== listId));
    setCards((prev) => prev.filter((card) => card.idList !== listId));
    if (activeCard?.idList === listId) {
      setActiveCard(null);
    }
    message.success("List archived!");
  }

  async function handleCreateCard({ name, idList }) {
    const createdCard = await createCard({ name, idList });

    if (createdCard?.id) {
      setCards((prev) => [...prev, createdCard]);
    }
    message.success("Card added!");
  }

  async function handleDeleteCard(cardId) {
    try {
      await deleteCard(cardId);
      setCards((prev) => prev.filter((card) => card.id !== cardId));
      if (activeCard?.id === cardId) {
        setActiveCard(null);
      }
      message.success("Card deleted!");
    } catch {
      message.error("Failed to delete card.");
    }
  }

  const backgroundGradient = resolveBoardGradient(board);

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
              const listCards = cards.filter(
                (card) => card && card.idList === list.id,
              );

              return (
                <ListColumn
                  key={list.id}
                  list={list}
                  cards={listCards}
                  onCreateCard={handleCreateCard}
                  onDeleteCard={handleDeleteCard}
                  onArchiveList={handleArchiveList}
                  onSelectCard={setActiveCard}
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
          onClose={() => setActiveCard(null)}
        />
      </div>
    </>
  );
}
