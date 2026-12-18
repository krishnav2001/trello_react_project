import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Row,
  Col,
  Card,
  Modal,
  Input,
  Spin,
  message,
  Typography,
  Button,
} from "antd";
import { getBoards, createBoard } from "../api/boards";
import { Helmet } from "react-helmet-async";
import {
  BOARD_GRADIENTS,
  getSavedGradients,
  saveBoardGradient,
  resolveBoardGradient,
} from "../utils/boardGradients";

export default function HomePage({
  isModalOpen,
  setIsModalOpen,
  refreshBoardsKey,
  onBoardCreated,
}) {
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [boardName, setBoardName] = useState("");
  const [creating, setCreating] = useState(false);
  const [selectedGradient, setSelectedGradient] = useState(BOARD_GRADIENTS[0]);
  const [savedGradients, setSavedGradients] = useState(() =>
    getSavedGradients(),
  );
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchBoards() {
      try {
        const data = await getBoards();
        setBoards(data);
      } catch {
        message.error("Failed to load the boards.");
      } finally {
        setLoading(false);
      }
    }
    fetchBoards();
  }, [refreshBoardsKey]);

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
      setBoards((prev) => [...prev, newBoard]);
      saveBoardGradient(newBoard.id, selectedGradient.gradient);
      setSavedGradients((prev) => ({
        ...prev,
        [newBoard.id]: selectedGradient.gradient,
      }));
      onBoardCreated?.();
      setBoardName("");
      setSelectedGradient(BOARD_GRADIENTS[0]);
      setIsModalOpen(false);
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
                {/* Used Ant Design Card with `cover` for gradient banner + light body for board name */}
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
          onCancel={() => setIsModalOpen(false)}
          confirmLoading={creating}
          okText="Create"
        >
          {/* Added gradient preview & swatch picker inside the modal */}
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
                    aria-label={`Select ${item.name || "gradient"}`}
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
