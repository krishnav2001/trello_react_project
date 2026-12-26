import { Button } from "antd";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import trelloLogo from "../assets/trello-logo.svg";
import { openCreateBoardModal } from "../redux/uiSlice";

export default function Navbar() {
  const dispatch = useDispatch();

  return (
    <>
      <div className="navbar flex justify-between items-center bg-white border-2 border-gray-300 p-2">
        <Link
          to="/boards"
          aria-label="Go to Boards"
          className="flex items-center rounded-md transition hover:opacity-90"
        >
          <img src={trelloLogo} alt="Trello logo" className="h-7 w-7" />
        </Link>
        <Button type="primary" onClick={() => dispatch(openCreateBoardModal())}>
          Create
        </Button>
        <span className="indentity-logo w-10 h-10 rounded-full bg-gray-400 text-white flex justify-center items-center">
          KV
        </span>
      </div>
    </>
  );
}
