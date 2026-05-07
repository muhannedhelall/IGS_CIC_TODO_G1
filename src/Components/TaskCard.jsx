import React from "react";
import EditTaskModal from "./EditTaskModal";

function TaskCard({ task, setTasks }) {
  return (
    <div className="flex justify-between item-center gap-4 bg-white rounded-md p-2">
      <div className="flex items-center gap-4">
        <input
          checked={task.completed}
          onChange={() =>
            setTasks((prev) =>
              prev.map((taskItem) =>
                taskItem.id === task.id
                  ? { ...taskItem, completed: !taskItem.completed }
                  : taskItem,
              ),
            )
          }
          className="size-7 accent-amber-300"
          type="checkbox"
        />
        <div>
          <h3
            className={
              "font-bold text-lg " + (task.completed ? "line-through" : "")
            }
          >
            {task.title}
          </h3>
          <span className="font-serif">{task.date}</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <EditTaskModal oldTask={task} setTasks={setTasks}/>
        <button
          onClick={() => {
            let res = confirm("Are you sure you want to delete the task?");
            if (res)
              setTasks((prev) =>
                prev.filter((taskItem) => taskItem.id !== task.id),
              );
          }}
          className="border px-4 py-2 rounded-md bg-red-500 text-white hover:bg-red-600"
        >
          delete
        </button>
      </div>
    </div>
  );
}

export default React.memo(TaskCard);
