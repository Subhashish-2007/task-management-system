
const columns = [
  {
    title: "To Do",
    status: "To Do",
    color: "bg-slate-500",
    lightColor: "bg-slate-100",
  },
  {
    title: "In Progress",
    status: "In Progress",
    color: "bg-blue-500",
    lightColor: "bg-blue-50",
  },
  {
    title: "Completed",
    status: "Completed",
    color: "bg-green-500",
    lightColor: "bg-green-50",
  },
];

function KanbanBoard({ tasks, onUpdateTask }) {
  const priorityStyles = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Low: "bg-green-100 text-green-700",
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Page heading */}
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
          Kanban Board
        </h1>
        <p className="text-sm sm:text-base text-slate-500 mt-2">
          Organize and track your tasks by their current status.
        </p>
      </div>

      {/* Board columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 items-start">
        {columns.map((column) => {
          const columnTasks = tasks.filter(
            (task) => (task.status || "To Do") === column.status
          );

          return (
            <section
              key={column.status}
              className="min-w-0 bg-slate-200/70 rounded-xl p-3 sm:p-4"
            >
              {/* Column heading */}
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${column.color}`}
                  />
                  <h2 className="font-semibold text-slate-800 truncate">
                    {column.title}
                  </h2>
                </div>

                <span className="text-sm font-medium text-slate-600 bg-white rounded-full px-3 py-1">
                  {columnTasks.length}
                </span>
              </div>

              {/* Task cards */}
              <div className="flex flex-col gap-3">
                {columnTasks.length === 0 ? (
                  <div className="bg-white/70 border border-dashed border-slate-300 rounded-lg p-6 text-center">
                    <p className="text-sm text-slate-400">
                      No tasks here yet.
                    </p>
                  </div>
                ) : (
                  columnTasks.map((task) => (
                    <article
                      key={task.id}
                      className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm min-w-0"
                    >
                      {/* Task title */}
                      <h3 className="font-semibold text-slate-800 break-words">
                        {task.title}
                      </h3>

                      {/* Description */}
                      {task.description && (
                        <p className="text-sm text-slate-500 mt-2 break-words whitespace-pre-wrap">
                          {task.description}
                        </p>
                      )}

                      {/* Priority and due date */}
                      <div className="flex flex-wrap items-center gap-2 mt-4">
                        <span
                          className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                            priorityStyles[task.priority] ||
                            "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {task.priority || "Low"}
                        </span>

                        {task.dueDate && (
                          <span className="text-xs text-slate-500">
                            Due: {task.dueDate}
                          </span>
                        )}
                      </div>

                      {/* Change status */}
                      <div className="mt-4 pt-3 border-t border-slate-100">
                        <label
                          htmlFor={`status-${task.id}`}
                          className="block text-xs font-medium text-slate-500 mb-2"
                        >
                          Move task
                        </label>

                        <select
                          id={`status-${task.id}`}
                          value={task.status || "To Do"}
                          onChange={(e) =>
                            onUpdateTask({
                              ...task,
                              status: e.target.value,
                            })
                          }
                          className="w-full min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        >
                          {columns.map((option) => (
                            <option
                              key={option.status}
                              value={option.status}
                            >
                              {option.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

export default KanbanBoard;
