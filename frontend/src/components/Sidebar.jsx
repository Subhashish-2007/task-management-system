import { useState } from "react";
import { NavLink } from "react-router-dom";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
    {!isOpen && (
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 bg-slate-900 text-white p-2 rounded-lg"
      >
        ☰
      </button>
    )}
    {isOpen && (
      <div
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 bg-black/40 z-30 md:hidden"
      />
    )}
    <aside
      className={`fixed md:static top-0 left-0 z-40 w-64 h-screen overflow-y-auto shrink-0 bg-slate-900 text-white p-6 transform transition-transform duration-300
      ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
    >
      <button
        onClick={() => setIsOpen(false)}
        className="md:hidden absolute top-5 right-5 text-white text-2xl"
      >
        ✕
      </button>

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
              onClick={() => setIsOpen(false)}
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
              onClick={() => setIsOpen(false)}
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
              to="/kanban"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block p-3 rounded-lg cursor-pointer ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "hover:bg-slate-700"
                }`
              }
            >
              Kanban Board
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/calendar"
              onClick={() => setIsOpen(false)}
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
              onClick={() => setIsOpen(false)}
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
    </>
  );
}

export default Sidebar;