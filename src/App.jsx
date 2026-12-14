import { useState } from "react";
import { ConfigProvider } from "antd";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import BoardsDetailsPage from "./pages/BoardsDetailsPage";
import Navbar from "./components/Navbar";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refreshBoardsKey, setRefreshBoardsKey] = useState(0);
  return (
    <ConfigProvider>
      <BrowserRouter>
        <Navbar onOpenCreateModal={() => setIsModalOpen(true)} />
        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/boards" replace />} />
            <Route
              path="/boards"
              element={
                <HomePage
                  isModalOpen={isModalOpen}
                  setIsModalOpen={setIsModalOpen}
                  refreshBoardsKey={refreshBoardsKey}
                  onBoardCreated={() => setRefreshBoardsKey((k) => k + 1)}
                />
              }
            />
            <Route path="/boards/:boardId" element={<BoardsDetailsPage />} />
            <Route path="*" element={<Navigate to="/boards" replace />} />
          </Routes>
        </main>
      </BrowserRouter>
    </ConfigProvider>
  );
}
