import { Outlet } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Navbar from "../components/Navbar";

export default function MainLayout({ onOpenCreateModal }) {
  return (
    <>
      <Helmet defaultTitle="Trello" titleTemplate="%s | Trello" />
      <div className="min-h-screen flex flex-col">
        <Navbar onOpenCreateModal={onOpenCreateModal} />
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </>
  );
}
