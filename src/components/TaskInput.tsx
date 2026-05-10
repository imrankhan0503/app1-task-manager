import { useState } from "react";

type Props = {
  onAdd: (text: string) => void;
};

export default function TaskInput({ onAdd }: Props) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    const value = text.trim();
    if (!value) return;

    onAdd(value);
    setText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleAdd();
  };

  const isEmpty = !text.trim();

  return (
    <div className="flex flex-col sm:flex-row gap-2 mb-4">
      <input
        className="border p-2 flex-1 rounded"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Enter task..."
      />

      <button
        onClick={handleAdd}
        disabled={isEmpty}
        className={`px-4 py-2 rounded text-white transition cursor-pointer ${
          isEmpty
            ? "bg-gray-400"
            : "bg-green-600 hover:opacity-90"
        }`}
      >
        Add
      </button>
    </div>
  );
}