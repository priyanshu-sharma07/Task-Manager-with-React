import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import Button from "./ui/Button";
import { FolderKanban } from "lucide-react";

function Header() {
  const { user, setUser } = useContext(AuthContext);

  function handleClick() {
    setUser(null);
  }

  return (
    <header className="px-3 py-2">
      <div className="px-2 rounded-2xl py-1 flex items-center justify-between  bg-slate-100">
        <h1 className="font-semibold flex gap-2 text-gray-800 items-center">
          <FolderKanban size={30} fill="yellow"/> TASK MANAGER
        </h1>
        {user ? (
          <nav className="flex gap-4 items-center text-gray-700 ">
            <Link to="/" className="hover:text-gray-900">
              Home
            </Link>
            <Link to="/all-task" className="hover:text-gray-900">
              All Task
            </Link>
            <Link to="/add-task" className="hover:text-gray-900">
              Add Task
            </Link>
            <Button
              type="button"
              text="Logout"
              onClick={handleClick}
              className="bg-slate-600"
            />
          </nav>
        ) : (
          <Link
            to={"/login"}
            className="py-1 px-3 my-1 bg-slate-600 text-white rounded-2xl"
          >
            Login
          </Link>
        )}
      </div>
    </header>
  );
}

export default Header;
