import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home";
import TodoList from "../pages/TodoList";
import CreateTodo from "../pages/CreateTodo";
import EditTodo from "../pages/EditTodo";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/todos" element={<TodoList />} />
      <Route path="/todos/create" element={<CreateTodo />} />
      <Route path="/todos/:id/edit" element={<EditTodo />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
