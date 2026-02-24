import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;

    onAdd(value);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit} className="row">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a cute task..."
      />
      <button type="submit">Add</button>
    </form>
  );
}