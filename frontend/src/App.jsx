
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="flex min-h-screen bg-slate-100">

      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <main className="flex-1">

        {/* Navbar */}
        <Navbar />

        {/* Dashboard content */}
        <div className="p-8">

          <h1 className="text-3xl font-bold text-slate-800">
            Dashboard
          </h1>

          <p className="text-slate-500 mt-2">
            Welcome to your Task Management System.
          </p>

        </div>

      </main>

    </div>
  );
}

export default App;
