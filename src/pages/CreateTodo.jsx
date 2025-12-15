import { useNavigate } from "react-router-dom";
import TodoForm from "../components/TodoForm";
import { createTodo } from "../services/todoApi";
import { toast } from "react-toastify";

export default function CreateTodo() {
  const navigate = useNavigate();

  const handleCreate = async (data) => {
    await createTodo({ ...data, id: Date.now() });
    toast.success("Todo created successfully!");
    navigate("/todos");
  };

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">Create Todo</h2>
      <TodoForm
        initialData={{
          title: "",
          description: "",
          status: "pending",
          image: "",
        }}
        onSubmit={handleCreate}
      />
    </>
  );
}
