import React, { useState } from "react";
import { usetodoContext } from "../../context/todoContext";

export default function TodoItem({ todo }) {
  const [todovalue, settodoValue] = useState(todo.todoText);
  const [updateable, setUptable] = useState(true);
  const { toggleComplete, deleteTodo, editTodo } = usetodoContext();

  const handleisUpdatable = () => {
    setUptable((prev) => !prev);
  };

  const handletodoEdit = (e) => {
    settodoValue(e.target.value);
  };

  return (
    <div className="p-1 mx-auto">
      <div
        className={`${todo.completed ? "bg-green-500" : "bg-pink-50"} p-3 rounded-md w-full flex gap-5`}
      >
        <input
          id={todo.id}
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleComplete(todo.id)}
        />

        <input
          type="text"
          name=""
          id=""
          value={todovalue}
          onChange={handletodoEdit}
          readOnly={updateable}
          className={` ${todo.completed ? "line-through" : ""} outline-none w-full`}
        />
        <div className="ml-auto items-end flex gap-4">
          {!todo.completed && (
            <button
              type="button"
              className=""
              onClick={() => {
                if (!updateable) {
                  editTodo({ ...todo, todoText: todovalue }, todo.id);
                }
                handleisUpdatable();
              }}
            >
              {updateable ? "✏️" : "📁"}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              deleteTodo(todo.id);
            }}
          >
            ❌
          </button>
        </div>
      </div>
    </div>
  );
}
