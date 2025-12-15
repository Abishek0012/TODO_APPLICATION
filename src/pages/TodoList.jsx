import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getTodos, deleteTodo, updateTodo } from "../services/todoApi";
import TodoCard from "../components/TodoCard";
import { toast } from "react-toastify";

export default function TodoList() {
  const [todos, setTodos] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await getTodos();
        setTodos(data);
      } catch {
        toast.error("Failed to load todos!");
        setTodos([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleDelete = (todo) => {
    const toastId = toast.info(
      <div className="flex flex-col space-y-2">
        <span>Delete "{todo.title}"?</span>
        <div className="flex justify-end gap-2 mt-2">
          <button
            onClick={async (e) => {
              e.stopPropagation(); 
              await deleteTodo(todo.id);
              toast.dismiss(toastId);
              toast.success("Todo deleted!");
              setTodos(await getTodos());
            }}
            className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
          >
            Confirm
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              toast.dismiss(toastId);
            }}
            className="px-3 py-1 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 transition"
          >
            Cancel
          </button>
        </div>
      </div>,
      {
        autoClose: false,
        closeOnClick: true,
        position: "top-center",
      }
    );
  };

  const handleToggleStatus = async (todo) => {
    const updated = {
      ...todo,
      status: todo.status === "pending" ? "completed" : "pending",
    };
    await updateTodo(updated);
    toast.success(`Todo marked ${updated.status}`, { position: "top-center" });
    setTodos(await getTodos());
  };

  if (loading) return <p className="text-center">Loading...</p>;

  return (
    <div className="space-y-4">
      <Link
        to="/todos/create"
        className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        + Create Todo
      </Link>

      {todos.length === 0 && (
        <p className="text-center text-gray-500">No todos found.</p>
      )}

      {todos.map((t) => (
        <TodoCard
          key={t.id}
          todo={t}
          onDelete={handleDelete}
          onToggleStatus={handleToggleStatus}
        />
      ))}
    </div>
  );
}
