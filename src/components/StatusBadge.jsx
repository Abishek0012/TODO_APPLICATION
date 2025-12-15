export default function StatusBadge({ status, onClick }) {
  return (
    <span
      onClick={onClick}
      className={`px-2 py-1 text-sm rounded font-medium cursor-pointer ${
        status === "completed"
          ? "bg-green-200 text-green-800"
          : "bg-yellow-200 text-yellow-800"
      } hover:opacity-80 transition`}
    >
      {status}
    </span>
  );
}
