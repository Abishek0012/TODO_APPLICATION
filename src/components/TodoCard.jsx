import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

export default function TodoCard({ todo, onDelete, onToggleStatus }) {
  return (
    <div className="flex items-center gap-4 bg-white shadow-lg rounded-xl p-4 hover:shadow-2xl transition">
      <img
        src={todo.image}
        alt={todo.title}
        className="h-20 w-20 rounded-lg object-cover border"
      />
      <div className="flex-1">
        <h3 className="text-lg font-semibold">{todo.title}</h3>
        <StatusBadge
          status={todo.status}
          onClick={() => onToggleStatus(todo)}
        />
      </div>
      <div className="flex gap-2">
        <Link
          to={`/todos/${todo.id}/edit`}
          className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Edit
        </Link>
        <button
          onClick={() => onDelete(todo)} 
          className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
