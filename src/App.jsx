import { useState } from "react";
import { ConfigProvider } from "antd";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import BoardsDetailsPage from "./pages/BoardsDetailsPage";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refreshBoardsKey, setRefreshBoardsKey] = useState(0);
  return (
    <ConfigProvider>
      <BrowserRouter>
        <main>
          <Routes>
            <Route
              element={
                <MainLayout onOpenCreateModal={() => setIsModalOpen(true)} />
              }
            >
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
            </Route>
            <Route path="*" element={<Navigate to="/boards" replace />} />
          </Routes>
        </main>
      </BrowserRouter>
    </ConfigProvider>
  );
}
