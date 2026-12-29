// src/pages/HomePage.tsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Row, Col, Card, Modal, Input, Spin, message, Typography, Button } from "antd";
import { Helmet } from "react-helmet-async";
import { getBoards, createBoard } from "../api/boards";
import {
  BOARD_GRADIENTS,
  getSavedGradients,
  saveBoardGradient,
  resolveBoardGradient,
} from "../utils/boardGradients";
import {
  setBoardsLoading,
  setBoards,
  addBoard,
  setSavedGradients,
} from "../redux/boardsSlice";
import { closeCreateBoardModal } from "../redux/uiSlice";
import { useAppDispatch, useAppSelector } from "../redux/store";
import type { BoardGradientOption } from "../types/trello";

export default function HomePage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const boards = useAppSelector((state) => state.boards.items);
  const loading = useAppSelector((state) => state.boards.loading);
  const savedGradients = useAppSelector((state) => state.boards.savedGradients);
  const isModalOpen = useAppSelector((state) => state.ui.isCreateBoardModalOpen);

  const [boardName, setBoardName] = useState("");
  const [creating, setCreating] = useState(false);
  const [selectedGradient, setSelectedGradient] = useState<BoardGradientOption>(
    BOARD_GRADIENTS[0],
  );

  useEffect(() => {
    let active = true;

    async function fetchBoards() {
      dispatch(setSavedGradients(getSavedGradients()));
      dispatch(setBoardsLoading(true));
      try {
        const data = await getBoards();
        if (active) dispatch(setBoards(Array.isArray(data) ? data : []));
      } catch {
        if (active) {
          dispatch(setBoardsLoading(false));
          message.error("Failed to load the boards.");
        }
      }
    }

    fetchBoards();
    return () => {
      active = false;
    };
  }, [dispatch]);

  async function handleCreateBoard() {
    const trimmed = boardName.trim();
    if (!trimmed) {
      message.warning("Please enter a board title.");
      return;
    }

    try {
      setCreating(true);
      const newBoard = await createBoard({
        name: trimmed,
        prefs_backgroundColor: selectedGradient.trelloColor,
      });
      saveBoardGradient(newBoard.id, selectedGradient.gradient);
      dispatch(
        addBoard({
          board: newBoard,
          gradient: selectedGradient.gradient,
        }),
      );
      setBoardName("");
      setSelectedGradient(BOARD_GRADIENTS[0]);
      dispatch(closeCreateBoardModal());
      message.success("Board created!");
    } catch {
      message.error("Failed to create board.");
    } finally {
      setCreating(false);
    }
  }

  if (loading) {
    return (
      <>
        <Helmet>
          <title>Boards | Trello</title>
        </Helmet>
        <div className="flex justify-center items-center">
          <Spin size="large" />
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Boards | Trello</title>
      </Helmet>
      <div className="home-main w-screen h-screen">
        <div className="heading w-full bg-gray-100 text-black font-black text-2xl flex justify-start items-center p-2.5 mb-2">
          <h1>YOUR WORKSPACES</h1>
        </div>
        <Row gutter={[16, 16]} className="px-6 py-6 md:px-16 lg:px-28">
          {boards.map((board) => {
            const gradient = resolveBoardGradient(board, savedGradients);

            return (
              <Col key={board.id} xs={24} sm={12} md={8} lg={6}>
                <Card
                  hoverable
                  onClick={() => navigate(`/boards/${board.id}`)}
                  cover={
                    <div
                      style={{ backgroundImage: gradient }}
                      className="h-20 w-full"
                    />
                  }
                  styles={{
                    body: {
                      padding: "10px 12px",
                      backgroundColor: "#f3f4f6",
                    },
                  }}
                  className="overflow-hidden rounded-lg border border-gray-200"
                >
                  <Typography.Text
                    strong
                    className="block truncate text-gray-800"
                  >
                    {board.name}
                  </Typography.Text>
                </Card>
              </Col>
            );
          })}
        </Row>

        <Modal
          title="Create New Board"
          open={isModalOpen}
          onOk={handleCreateBoard}
          onCancel={() => dispatch(closeCreateBoardModal())}
          confirmLoading={creating}
          okText="Create"
        >
          <div className="space-y-4">
            <div
              style={{ backgroundImage: selectedGradient.gradient }}
              className="h-24 w-full rounded-lg"
            />
            <div className="grid grid-cols-4 gap-2">
              {BOARD_GRADIENTS.map((item) => {
                const active = item.id === selectedGradient.id;
                return (
                  <Button
                    key={item.id}
                    aria-pressed={active}
                    aria-label={`Select ${item.label || "gradient"}`}
                    onClick={() => setSelectedGradient(item)}
                    style={{
                      backgroundImage: item.gradient,
                      border: active ? "2px solid #2563eb" : "none",
                    }}
                    className="h-8 w-full border-0 rounded-md"
                  >
                    {active ? "✓" : ""}
                  </Button>
                );
              })}
            </div>
            <Input
              placeholder="Enter board title..."
              value={boardName}
              onChange={(e) => setBoardName(e.target.value)}
              onPressEnter={handleCreateBoard}
              autoFocus
            />
          </div>
        </Modal>
      </div>
    </>
  );
}