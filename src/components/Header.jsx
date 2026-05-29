import { FaUserCircle } from "react-icons/fa";

function Header() {
  const username =
    localStorage.getItem("username");

  return (
    <header className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="font-bold text-xl">
        Murata Dashboard
      </h1>

      <div className="flex items-center gap-3">
        <span>{username}</span>

        <FaUserCircle size={25} />
      </div>
    </header>
  );
}

export default Header;