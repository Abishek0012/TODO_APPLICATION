import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="text-center mt-12 space-y-6">
      <h2 className="text-4xl font-extrabold text-blue-600">
        Welcome to Todo App
      </h2>
      <p className="text-gray-700 text-lg">Manage your tasks easily!</p>

      <div className="flex justify-center gap-4 mt-6">
        <Link
          to="/todos"
          className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow hover:shadow-md transition"
        >
          View Todos
        </Link>
        <Link
          to="/todos/create"
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:shadow-md transition"
        >
          Create Todo
        </Link>
      </div>
    </div>
  );
}
