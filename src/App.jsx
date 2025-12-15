import AppRoutes from "./routes/AppRoutes";
import Header from "./components/Header";

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-4xl mx-auto p-6 pt-28">
        <AppRoutes />
      </main>
    </div>
  );
}
