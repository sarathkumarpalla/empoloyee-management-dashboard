import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="w-60 bg-gray-800 text-white">
      <nav className="flex flex-col p-4 gap-3">
        <NavLink
          to="/dashboard"
          className="p-2 rounded hover:bg-gray-700"
        >
          Home
        </NavLink>

        <NavLink
          to="/dashboard/employees"
          className="p-2 rounded hover:bg-gray-700"
        >
          Employees
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;