import AddTask from "../components/AddTask";
import RecentTasks from "../components/RecentTasks";
import { useState } from "react";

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
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [priorityFilter, setPriorityFilter] = useState("All");
    const [sortBy, setSortBy] = useState("newest");
    const filteredTasks = tasks.filter((task) => {
        
        const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              (task.description || "").toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus =
            statusFilter === "All" || task.status === statusFilter;

        const matchesPriority =
            priorityFilter === "All" || task.priority === priorityFilter;

        return matchesSearch && matchesStatus && matchesPriority;
    });
    const sortedTasks = [...filteredTasks].sort((a, b) => {
        if (sortBy === "newest") {
            return b.id - a.id;
        }

        if (sortBy === "oldest") {
            return a.id - b.id;
        }

        if (sortBy === "dueDateAsc") {
            return (a.dueDate || "9999-12-31").localeCompare(
                b.dueDate || "9999-12-31"
            );
        }

        if (sortBy === "dueDateDesc") {
            return (b.dueDate || "").localeCompare(a.dueDate || "");
        }

        if (sortBy === "priority") {
            const priorityOrder = {
                High: 3,
                Medium: 2,
                Low: 1,
            };

            return priorityOrder[b.priority] - priorityOrder[a.priority];
        }

        return 0;
    });
    return (
        <div className="p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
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
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-medium"
            >
            + Add Task
            </button>
        </div>
        <div className="mt-8">
            <input
                type="text"
                placeholder="Search tasks by title or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {/* Status Filter */}
            <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full min-w-0 p-3 border border-slate-300 rounded-lg bg-white"
            >
                <option value="All">All Status</option>
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
            </select>

            {/* Priority Filter */}
            <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="w-full min-w-0 p-3 border border-slate-300 rounded-lg bg-white"
            >
                <option value="All">All Priorities</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
            </select>
            {/* Sorting */}
            <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full min-w-0 p-3 border border-slate-300 rounded-lg bg-white"
            >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="dueDateAsc">Due Date (Earliest)</option>
                <option value="dueDateDesc">Due Date (Latest)</option>
                <option value="priority">Priority (High to Low)</option>
            </select>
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
            tasks={sortedTasks}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleEditTask}
            title="All Tasks"
        />
        </div>
    );
}

export default MyTasks;
