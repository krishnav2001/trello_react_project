import { Button } from "antd";
import { Link } from "react-router-dom";

export default function Navbar({ onOpenCreateModal }) {
  return (
    <>
      <div className="navbar flex justify-between items-center bg-white border-2 border-gray-300 p-2">
        <Link
                to="/boards"
                aria-label="Go to Boards"
                className="flex items-center rounded-md transition hover:opacity-90"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="h-7 w-7"
                  role="img"
                  aria-label="Trello logo"
                >
                  <rect width="24" height="24" rx="4" fill="#1d4ed8" />
                  <rect x="5" y="5" width="5.5" height="14" rx="1" fill="#ffffff" />
                  <rect x="13.5" y="5" width="5.5" height="9" rx="1" fill="#ffffff" />
                </svg>
              </Link>
        <Button type="primary" onClick={onOpenCreateModal}>Create</Button>
        <span className="indentity-logo w-10 h-10 rounded-full bg-gray-400 text-white flex justify-center items-center">
          KV
        </span>
      </div>
    </>
  );
}
