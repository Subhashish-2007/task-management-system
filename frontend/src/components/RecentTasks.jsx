
function RecentTasks() {
  const tasks = [
    {
      id: 1,
      title: "Complete DSA practice",
      priority: "High",
      dueDate: "18 Dec",
      status: "In Progress",
    },
    {
      id: 2,
      title: "Build React dashboard",
      priority: "Medium",
      dueDate: "20 Dec",
      status: "To Do",
    },
    {
      id: 3,
      title: "Update project README",
      priority: "Low",
      dueDate: "22 Dec",
      status: "Completed",
    },
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 mt-8 p-6">
      <h2 className="text-xl font-bold text-slate-800 mb-6">
        Recent Tasks
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-sm text-slate-500 border-b border-slate-200">
              <th className="py-3">Task</th>
              <th className="py-3">Priority</th>
              <th className="py-3">Due Date</th>
              <th className="py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className="border-b border-slate-100">
                <td className="py-4 font-medium text-slate-700">
                  {task.title}
                </td>
                <td className="py-4">
                    <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        task.priority === "High"
                            ? "bg-red-100 text-red-700"
                            : task.priority === "Medium"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-green-100 text-green-700"
                        }`}
                    >
                        {task.priority}
                    </span>
                </td>
                <td className="py-4 text-sm text-slate-600">
                  {task.dueDate}
                </td>
                <td className="py-4">
                    <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        task.status === "Completed"
                            ? "bg-green-100 text-green-700"
                            : task.status === "In Progress"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-slate-100 text-slate-700"
                        }`}
                    >
                        {task.status}
                    </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentTasks;
