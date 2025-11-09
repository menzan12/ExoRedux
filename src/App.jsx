import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-200">
      <div className="w-full max-w-lg bg-white shadow-2xl rounded-xl p-6 transform hover:scale-[1.01] transition-transform duration-300">
        <h1 className="text-3xl font-extrabold text-center mb-6 text-gray-700">
          📝 Ma ToDo App
        </h1>
        <AddTask />
        <ListTask />
      </div>
    </div>
  );
}
