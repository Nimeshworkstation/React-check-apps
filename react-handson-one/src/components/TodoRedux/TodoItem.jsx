import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { removeTodo, editTodo } from "../../features/TodoRedux/todoSlice";

export default function TodoItem({ todo }) {
  const dispatch = useDispatch();
  const [updateable, setUptable] = useState(true);
  const handleUpdate = (id, text) => {
    dispatch(editTodo({ id, todotext: text }));
  };

  return (
    <div className="p-1 mx-auto">
      <div className="bg-pink-50 p-3 rounded-md w-full flex gap-5">
        <input
          type="text"
          name=""
          id=""
          value={todo.text}
          readOnly={updateable}
          className="outline-none w-full"
        />
        <div className="ml-auto items-end flex gap-4">
          <button
            type="button"
            className=""
            onClick={() => {
              handleUpdate(todo.id, todo.text);
            }}
          >
            ✏️
          </button>

          <button
            type="button"
            onClick={() => {
              dispatch(removeTodo({ id: todo.id }));
            }}
          >
            ❌
          </button>
        </div>
      </div>
    </div>
  );
}
