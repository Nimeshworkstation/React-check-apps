import React, { useState, useId, useRef } from "react";
import { usetodoContext } from "../../context/todoContext";
export default function TodoForm() {
  const inputId = useId();
  const inputRef = useRef(null);
  const [todoText, settodoText] = useState("");
  const { addTodo } = usetodoContext();

  const handleClick = (e) => {
    e.preventDefault();
    addTodo({ id: Date.now(), todoText: todoText, completed: false });
    settodoText("");
  };
  const handleKeyDown = () => {
    addTodo({ id: Date.now(), todoText: todoText, completed: false });
    settodoText("");
  };

  return (
    <div className="p-4 mx-auto">
      <div className="flex rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-200">
        <input
          ref={inputRef}
          type="text"
          name="todotask"
          value={todoText}
          onChange={(e) => {
            settodoText(e.target.value);
          }}
          id={inputId}
          placeholder="Write Todo..."
          className="bg-gray-100 w-full px-4 py-3 text-gray-700 placeholder-gray-400 outline-none focus:bg-white focus:ring-2 focus:ring-green-400 transition-all duration-200"
        />
        <button
          type="button"
          onClick={handleClick}
          onKeyDown={handleKeyDown}
          className="bg-green-500 hover:bg-green-600 active:bg-green-700 px-6 py-3 text-white font-medium text-sm tracking-wide transition-colors duration-200 whitespace-nowrap"
        >
          + Add
        </button>
      </div>
    </div>
  );
}
