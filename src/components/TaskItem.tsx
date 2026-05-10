import type { Task } from "../types/Task";

type Props = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TaskItem({
  task,
  onToggle,
  onDelete,
}: Props) {
  return (
    <li className="flex justify-between items-center p-2 border rounded mb-2 transition hover:shadow-md hover:scale-[1.01]">

      <span
        onClick={() => onToggle(task.id)}
        className={`cursor-pointer ${
          task.completed ? "line-through text-gray-400" : ""
        }`}
      >
        {task.text}
      </span>

      <button
        onClick={() => onDelete(task.id)}
        className="text-red-500 font-bold cursor-pointer"
      >
        X
      </button>

    </li>
  );
}