import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
// Components
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import KanbanBoard from "./components/KanbanBoard";
//pages
import MyTasks from "./pages/MyTasks";
import Dashboard from "./pages/Dashboard";
import Calendar from "./pages/Calendar";

function App() {
  const [showAddTask, setShowAddTask] = useState(false);
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("tasks");
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
      console.error("Failed to load tasks:", error);
      return [];
    }
  });
  const [editingTask, setEditingTask] = useState(null);

  function handleAddTask(newTask) {
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  }

  function handleDeleteTask(taskId) {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== taskId)
    );
  }

  function handleUpdateTask(updatedTask) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task
      )
    );

    setEditingTask(null);
  }
  
  function handleEditTask(task) {
    setEditingTask(task);
    setShowAddTask(true);
  }
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100">

      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <main className="flex-1 min-w-0 w-full h-screen overflow-y-auto">

        {/* Navbar */}
        <Navbar />

        {/* Dashboard content */}
        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                tasks={tasks}
                showAddTask={showAddTask}
                setShowAddTask={setShowAddTask}
                editingTask={editingTask}
                setEditingTask={setEditingTask}
                handleAddTask={handleAddTask}
                handleUpdateTask={handleUpdateTask}
                handleDeleteTask={handleDeleteTask}
                handleEditTask={handleEditTask}
              />
            }
          />
          <Route
            path="/tasks"
            element={
              <MyTasks
                tasks={tasks}
                showAddTask={showAddTask}
                setShowAddTask={setShowAddTask}
                editingTask={editingTask}
                setEditingTask={setEditingTask}
                handleAddTask={handleAddTask}
                handleUpdateTask={handleUpdateTask}
                handleDeleteTask={handleDeleteTask}
                handleEditTask={handleEditTask}
              />
            }
          />
          <Route
            path="/kanban"
            element={
              <KanbanBoard
                tasks={tasks}
                onUpdateTask={handleUpdateTask}
              />
            }
          />
          <Route path="/calendar" element={<Calendar />} />
          <Route
            path="*"
            element={<h1 className="p-8 text-2xl">Page Not Found</h1>}
          />
        </Routes>

      </main>

    </div>
  );
}

export default App;
