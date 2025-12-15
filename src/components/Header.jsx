import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-blue-600 shadow-md z-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-3 items-center h-16">
          <h1 className="text-2xl font-bold text-white">Todo App</h1>
          <nav className="flex justify-center gap-4">
            <Link
              to="/"
              className="px-3 py-1 text-white rounded hover:bg-blue-500 transition"
            >
              Home
            </Link>
            <Link
              to="/todos"
              className="px-3 py-1 text-white rounded hover:bg-blue-500 transition"
            >
              Todos
            </Link>
          </nav>
          <div className="flex justify-end">
            <Link
              to="/todos/create"
              className="px-4 py-1.5 bg-white text-blue-600 rounded hover:bg-gray-200 transition font-medium"
            >
              Create Todo
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
