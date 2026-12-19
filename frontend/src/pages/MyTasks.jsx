import AddTask from "../components/AddTask";
import RecentTasks from "../components/RecentTasks";

function MyTasks({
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
    <div className="p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            My Tasks
          </h1>
          <p className="text-slate-500 mt-2">
            Manage all your tasks in one place.
          </p>
        </div>

        <button
          onClick={() => {
            setShowAddTask(true);
            setEditingTask(null);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-medium"
        >
          + Add Task
        </button>
      </div>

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

      <RecentTasks
        tasks={tasks}
        onDeleteTask={handleDeleteTask}
        onEditTask={handleEditTask}
        title="All Tasks"
      />
    </div>
  );
}

export default MyTasks;
