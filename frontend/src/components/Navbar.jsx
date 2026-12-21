
function Navbar() {
  return (
    <header className="flex items-center justify-between bg-white px-8 py-4 border-b border-slate-200">

      {/* Page title */}
      <div>
        <h1 className="pl-16 md:pl-6 text-xl font-bold text-slate-800">
          My Workspace
        </h1>

        <p className="text-sm text-slate-500">
          Manage your work efficiently
        </p>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-5">

        {/* Search */}
        <input
          type="text"
          placeholder="Search tasks..."
          className="border border-slate-300 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Notifications */}
        <button className="text-xl hover:text-blue-600">
          🔔
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
            D
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-800">
              User
            </p>
            <p className="text-xs text-slate-500">
              Free Account
            </p>
          </div>
        </div>

      </div>

    </header>
  );
}

export default Navbar;
