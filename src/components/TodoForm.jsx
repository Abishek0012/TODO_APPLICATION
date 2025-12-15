import { useState } from "react";

export default function TodoForm({ initialData, onSubmit }) {
  const [form, setForm] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [fileName, setFileName] = useState("No file chosen");

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);

    const reader = new FileReader();
    reader.onloadend = () =>
      setForm((prev) => ({ ...prev, image: reader.result }));
    reader.readAsDataURL(file);
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      setError(null);
      setLoading(true);
      await onSubmit(form);
    } catch {
      setError("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={submitHandler}
      className="bg-white shadow-lg rounded-xl p-6 space-y-4"
    >
      {error && <p className="text-red-600">{error}</p>}

      <input
        required
        type="text"
        placeholder="Title"
        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <textarea
        placeholder="Description (optional)"
        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={form.description || ""}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <select
        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={form.status}
        onChange={(e) => setForm({ ...form, status: e.target.value })}
      >
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>

      <div className="space-y-1">
        <div className="flex items-center gap-3">
          <input
            id="image-upload"
            type="file"
            accept="image/*"
            onChange={handleImage}
            className="hidden"
          />

          <label
            htmlFor="image-upload"
            className="cursor-pointer px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Choose File
          </label>

          <span className="text-sm text-gray-600 truncate max-w-50">
            {fileName}
          </span>
        </div>
      </div>

      {form.image && (
        <img
          src={form.image}
          alt="preview"
          className="h-32 w-32 rounded-lg object-cover border"
        />
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 font-semibold rounded-lg transition"
      >
        {loading ? "Saving..." : "Save"}
      </button>
    </form>
  );
}
