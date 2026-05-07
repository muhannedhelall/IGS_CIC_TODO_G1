import { useEffect, useState } from "react";
import TaskCard from "./Components/TaskCard";
import TaskModal from "./Components/TaskModal";

const allTasks = [
  {
    id: 1,
    title: "Sleep",
    date: "09:00 pm",
    completed: false,
  },
  {
    id: 2,
    title: "Eat",
    date: "05:00 pm",
    completed: false,
  },
  {
    id: 3,
    title: "Study",
    date: "10:00 am",
    completed: true,
  },
  {
    id: 4,
    title: "Play",
    date: "01:00 am",
    completed: true,
  },
];

function App() {
  const [tasks, setTasks] = useState(allTasks);
  const [displayedTasks, setDisplayedTasks] = useState(tasks);
  const [filterKey, setFilterKey] = useState("All");

  useEffect(() => {
    const filteredTasks = tasks.filter((task) => {
      switch (filterKey) {
        case "Completed":
          return task.completed;

        case "Not Completed":
          return !task.completed;

        default:
          return true;
      }
    });

    setDisplayedTasks(filteredTasks);
  }, [filterKey, tasks]);
  return (
    <>
      <div className="min-h-screen bg-purple-50">
        <div className="w-5xl mx-auto pt-20">
          <h1 className="text-center text-7xl font-bold uppercase">
            todo list
          </h1>
          <div className="flex gap-2 justify-between mt-14">
            <TaskModal setTasks={setTasks} />
            <select
              value={filterKey}
              onChange={(e) => setFilterKey(e.target.value)}
              className="w-40 border-none px-5 py-3 bg-gray-300 rounded-md"
            >
              <option value="All">All</option>
              <option value="Completed">Completed</option>
              <option value="Not Completed">Not Completed</option>
            </select>
          </div>
          <div className="flex flex-col gap-3 bg-gray-200 p-4 rounded-xl mt-4">
            {displayedTasks.map((task) => (
              <TaskCard key={task.id} task={task} setTasks={setTasks} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
