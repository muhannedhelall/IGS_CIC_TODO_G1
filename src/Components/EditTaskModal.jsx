import { useState } from "react";

function EditTaskModal({ oldTask, setTasks }) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState(oldTask.title);
  const [date, setDate] = useState(oldTask.date);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTasks((prev) =>
      prev.map((taskItem) =>
        taskItem.id === oldTask.id ? { ...taskItem, title, date } : taskItem,
      ),
    );
    // reset
    setTitle("");
    setDate("");
    setIsOpen(false);
  };

  return (
    <>
      {/* Open Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="border px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300"
      >
        edit
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-gray-100 w-full max-w-md p-6 rounded-2xl shadow-lg">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-purple-700">
                Edit Task
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Title */}
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm text-gray-600 mb-1"
                >
                  Task Title
                </label>
                <input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  placeholder="Enter task title"
                  required
                />
              </div>

              {/* Date */}
              <div>
                <label
                  htmlFor="date"
                  className="block text-sm text-gray-600 mb-1"
                >
                  Due Time
                </label>
                <input
                  id="date"
                  type="text"
                  placeholder="Enter due time."
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 text-gray-800"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-purple-500 hover:bg-purple-600 text-white"
                >
                  Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default EditTaskModal;
