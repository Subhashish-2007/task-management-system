import { useState } from "react";
import AddTask from "./components/AddTask";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import StatsCard from "./components/StatsCard";
import RecentTasks from "./components/RecentTasks";

function App() {
  const [showAddTask, setShowAddTask] = useState(false);
  const [tasks, setTasks] = useState([]);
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
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">
                Dashboard
              </h1>

              <p className="text-slate-500 mt-2">
                Welcome to your Task Management System.
              </p>
            </div>
            <button
              onClick={() =>{
                setShowAddTask(true)
                setEditingTask(null);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-medium"
            >
              + Add Task
            </button>
          </div>
            {showAddTask && (
              <AddTask
                onClose={() =>{
                  setShowAddTask(false);
                  setEditingTask(null);
                }}
                onAddTask={handleAddTask}
                initialTask={editingTask}
                onUpdateTask={handleUpdateTask}
              />
            )}

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

            <StatsCard
              title="Total Tasks"
              value={tasks.length}
              description="All your tasks"
              />

            <StatsCard
              title="To Do"
              value={tasks.filter(task => task.status === "To Do").length}
              description="Tasks waiting to start"
              />

            <StatsCard
              title="In Progress"
              value={tasks.filter(task => task.status === "In Progress").length}
              description="Tasks currently active"
              />

            <StatsCard
              title="Completed"
              value={tasks.filter(task => task.status === "Completed").length}
              description="Successfully completed"
              />
          </div> 
           
            {/* Recent Tasks */}
            <RecentTasks
              tasks={tasks}
              onDeleteTask={handleDeleteTask}
              onEditTask={handleEditTask}
            />
        </div>

      </main>

    </div>
  );
}

export default App;
