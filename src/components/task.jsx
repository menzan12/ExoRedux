import { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../features/tasksSlice";

export default function Task({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  const handleEdit = () => {
    if (isEditing && newDesc.trim() !== "") {
      dispatch(editTask({ id: task.id, description: newDesc }));
    }
    setIsEditing(!isEditing);
  };

  return (
    <div className="flex items-center justify-between bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg px-4 py-3 mb-2 shadow-sm transition-all">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={() => dispatch(toggleTask(task.id))}
          className="h-5 w-5 accent-blue-500"
        />
        {isEditing ? (
          <input
            className="border-b border-blue-400 px-2 py-1 focus:outline-none"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
          />
        ) : (
          <span
            className={`${
              task.isDone ? "line-through text-gray-400" : "text-gray-700"
            } text-lg`}
          >
            {task.description}
          </span>
        )}
      </div>
      <button
        onClick={handleEdit}
        className={`text-sm px-3 py-1 rounded-md font-medium transition-colors ${
          isEditing
            ? "bg-green-500 text-white hover:bg-green-600"
            : "bg-yellow-400 text-gray-800 hover:bg-yellow-500"
        }`}
      >
        {isEditing ? "Sauver" : "Modifier"}
      </button>
    </div>
  );
}
