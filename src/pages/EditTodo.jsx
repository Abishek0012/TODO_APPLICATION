import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import TodoForm from "../components/TodoForm";
import { getTodoById, updateTodo } from "../services/todoApi";
import { toast } from "react-toastify";

export default function EditTodo() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [todo, setTodo] = useState(null);

  useEffect(() => {
    (async () => {
      const data = await getTodoById(id);
      if (!data) navigate("/todos");
      else setTodo(data);
    })();
  }, [id, navigate]);

  const handleUpdate = async (data) => {
    await updateTodo({ ...data, id: Number(id) });
    toast.success("Todo updated successfully!");
    navigate("/todos");
  };

  if (!todo) return <p className="text-center">Loading...</p>;

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">Edit Todo</h2>
      <TodoForm initialData={todo} onSubmit={handleUpdate} />
    </>
  );
}
