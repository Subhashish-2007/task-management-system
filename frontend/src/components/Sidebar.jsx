import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-6">

      {/* Logo */}
      <h1 className="text-2xl font-bold mb-10">
        TaskFlow
      </h1>

      {/* Navigation */}
      <nav>
        <ul className="space-y-3">
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `block p-3 rounded-lg cursor-pointer ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "hover:bg-slate-700"
                }`
              }
            >
              Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/tasks"
              className={({ isActive }) =>
                `block p-3 rounded-lg cursor-pointer ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "hover:bg-slate-700"
                }`
              }
            >
              My Tasks
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/calendar"
              className={({ isActive }) =>
                `block p-3 rounded-lg cursor-pointer ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "hover:bg-slate-700"
                }`
              }
            >
              Calendar
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                `block p-3 rounded-lg cursor-pointer ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "hover:bg-slate-700"
                }`
              }
            >
              Settings
            </NavLink>
          </li>
        </ul>
      </nav>

    </aside>
  );
}

export default Sidebar;