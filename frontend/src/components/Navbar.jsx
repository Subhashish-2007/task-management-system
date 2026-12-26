
function Navbar() {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white px-4 sm:px-8 py-4 border-b border-slate-200">

      {/* Page title */}
      <div className="pl-12 sm:pl-0"> 
        <h1 className="text-xl font-bold text-slate-800">
          My Workspace
        </h1>

        <p className="text-sm text-slate-500">
          Manage your work efficiently
        </p>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-4">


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
