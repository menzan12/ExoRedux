import { useSelector, useDispatch } from "react-redux";
import { setFilter } from "../features/tasksSlice";
import Task from "./Task";

export default function ListTask() {
  const dispatch = useDispatch();
  const { list, filter } = useSelector((state) => state.tasks);

  const filteredTasks = list.filter((t) => {
    if (filter === "done") return t.isDone;
    if (filter === "notDone") return !t.isDone;
    return true;
  });

  return (
    <div>
      <div className="flex justify-center gap-3 mb-6">
        <button
          onClick={() => dispatch(setFilter("all"))}
          className={`px-3 py-1 rounded-lg font-medium ${
            filter === "all"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          Toutes
        </button>
        <button
          onClick={() => dispatch(setFilter("done"))}
          className={`px-3 py-1 rounded-lg font-medium ${
            filter === "done"
              ? "bg-green-500 text-white"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          Fait
        </button>
        <button
          onClick={() => dispatch(setFilter("notDone"))}
          className={`px-3 py-1 rounded-lg font-medium ${
            filter === "notDone"
              ? "bg-red-500 text-white"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          Pas fait
        </button>
      </div>

      <div>
        {filteredTasks.length > 0 ? (
          filteredTasks.map((t) => <Task key={t.id} task={t} />)
        ) : (
          <p className="text-center text-gray-400 italic">
            Aucune tâche à afficher.
          </p>
        )}
      </div>
    </div>
  );
}
