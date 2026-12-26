
import AddTask from "../components/AddTask";
import StatsCard from "../components/StatsCard";
import RecentTasks from "../components/RecentTasks";

function Dashboard({
    tasks,
    showAddTask,
    setShowAddTask,
    editingTask,
    setEditingTask,
    handleAddTask,
    handleUpdateTask,
    handleDeleteTask,
    handleEditTask,
}) {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Dashboard
          </h1>
          <p className="text-slate-500 mt-2">
            Welcome to your Task Management System.
          </p>
        </div>

        <button
          onClick={() => {
            setShowAddTask(true);
            setEditingTask(null);
          }}
          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-medium"
        >
          + Add Task
        </button>
      </div>

      {/* Add / Edit Task Modal */}
      {showAddTask && (
        <AddTask
          onClose={() => {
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
          description="Tasks successfully completed"
        />
      </div>

      {/* Recent Tasks */}
      <RecentTasks
        tasks={tasks.slice(0, 5)}
        onDeleteTask={handleDeleteTask}
        onEditTask={handleEditTask}
        title="Recent Tasks"
      />
    </div>
  );
}

export default Dashboard;
