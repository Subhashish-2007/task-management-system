
function RecentTasks({ tasks }) {
   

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
              {tasks.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-6 text-slate-400">
                    No tasks added yet.
                  </td>
                </tr>
              ) : (
                tasks.map((task) => (
                  <tr key={task.id} className="border-b border-slate-100">
                    <td className="py-4 font-medium text-slate-700">
                      {task.title}
                    </td>

                    <td className="py-4 text-sm text-slate-600">
                      {task.priority}
                    </td>

                    <td className="py-4 text-sm text-slate-600">
                      {task.dueDate}
                    </td>

                    <td className="py-4 text-sm text-slate-600">
                      {task.status}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentTasks;
