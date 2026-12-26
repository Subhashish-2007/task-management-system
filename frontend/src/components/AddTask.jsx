import { useState } from "react";
function AddTask({ onClose, onAddTask, initialTask, onUpdateTask }) {
        const [formData, setFormData] = useState(
            initialTask || {
                title: "",
                description: "",
                priority: "Low",
                dueDate: "",
                status: "To Do",
            }
        );

        function handleChange(e) {
            const { name, value } = e.target;

            setFormData({
            ...formData,
            [name]: value,
            });
        }

        function handleSubmit(e) {
            e.preventDefault();

            if (!formData.title.trim()) {
                alert("Please enter a task title");
                return;
            }

            if (initialTask) {
                onUpdateTask(formData);
            } else {
                onAddTask({
                ...formData,
                id: Date.now(),
                });
            }

            onClose();
            }
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-3 sm:p-4 z-50 overflow-y-auto">

      <div className="bg-white w-full max-w-lg rounded-xl p-4 sm:p-6 my-auto">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-800">
            {initialTask ? "Edit Task" : "Add New Task"}
          </h2>

          <button
            onClick={onClose}
            className="text-slate-500 hover:text-red-600 text-xl"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block text-sm font-medium mb-1">
              Task Title
            </label>
            <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter task title"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Description
            </label>
            <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter task description"
                rows="3"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Priority
            </label>
            <select name="priority" value={formData.priority} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-3 py-2">
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Due Date
            </label>
            <input
                type="date" name="dueDate" value={formData.dueDate} onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
                Status
            </label>
            <select name="status" value={formData.status} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-3 py-2">
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-4">
            <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
                Cancel
            </button>

            <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
                {initialTask ? "Save Changes" : "Add Task"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default AddTask;
