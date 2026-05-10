import { useEffect, useState } from "react";
import type { Task } from "./types/Task";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import "./App.css";

type Filter = "All" | "Active" | "Done";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>("All");
  const [dark, setDark] = useState(false);

  // LOAD
  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  // SAVE
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // ADD
  const addTask = (text: string) => {
    setTasks([
      ...tasks,
      { id: crypto.randomUUID(), text, completed: false },
    ]);
  };

  // TOGGLE
  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // DELETE
  const deleteTask = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const filtered = tasks.filter((t) => {
    if (filter === "Active") return !t.completed;
    if (filter === "Done") return t.completed;
    return true;
  });

  return (
    <div
      className={`app-bg bg-gray-100 transition ${
        dark
          ? "bg-linear-to-br from-gray-900 to-black text-white"
          : "bg-gray-100 text-gray-800"
      }`}
    >
      <div
        className={`card ${
          dark ? "bg-gray-800 border-gray-700" : "bg-white"
        }`}
      >

        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold">Task Manager</h1>

          <button
            onClick={() => setDark(!dark)}
            className="text-sm px-3 py-2 text-white bg-green-600 border rounded-2xl cursor-pointer"
          >
            {dark ? "Light" : "Dark"}
          </button>
        </div>

        {/* FILTER */}
        <div className="flex gap-2 justify-center mb-4 flex-wrap">
          {(["All", "Active", "Done"] as Filter[]).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`btn ${
                filter === type
                  ? "bg-green-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* INPUT */}
        <TaskInput onAdd={addTask} />

        {/* LIST */}
        {filtered.length === 0 ? (
          <p className="text-center text-gray-400 mt-4">
            No tasks yet — add one ✨
          </p>
        ) : (
          <TaskList
            tasks={filtered}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        )}

      </div>
    </div>
  );
}