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

          <li className="bg-blue-600 p-3 rounded-lg cursor-pointer">
            Dashboard
          </li>

          <li className="p-3 rounded-lg hover:bg-slate-700 cursor-pointer">
            My Tasks
          </li>

          <li className="p-3 rounded-lg hover:bg-slate-700 cursor-pointer">
            Calendar
          </li>

          <li className="p-3 rounded-lg hover:bg-slate-700 cursor-pointer">
            Settings
          </li>

        </ul>
      </nav>

    </aside>
  );
}

export default Sidebar;