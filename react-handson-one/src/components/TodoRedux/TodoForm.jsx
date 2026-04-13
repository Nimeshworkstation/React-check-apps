import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo } from "../../features/TodoRedux/todoSlice";

export default function TodoForm() {
  console.log("renderend");
  const dispatch = useDispatch();
  const texttoDo = useSelector((state) => state.todo.todotext);
  const [todoText, settodoText] = useState(texttoDo ? texttoDo : "");

  useEffect(() => {
    settodoText(texttoDo);
  }, [texttoDo]);

  const handleClick = (e) => {
    e.preventDefault();
    dispatch(addTodo({ todoText }));
    settodoText("");
  };
  const handleKeyDown = (e) => {
    e.preventDefault();

    settodoText("");
  };

  return (
    <div className="p-4 mx-auto">
      <div className="flex ">
        <input
          type="text"
          name="todotask"
          value={todoText}
          onChange={(e) => {
            settodoText(e.target.value);
          }}
          placeholder="Write Todo..."
          className=" rounded-md shadow-md hover:shadow-lg bg-gray-100 w-full px-4 py-3 text-gray-700 placeholder-gray-400 outline-none focus:bg-white focus:ring-2 focus:ring-green-400 transition-all duration-200"
        />
        <button
          type="button"
          onClick={handleClick}
          onKeyDown={handleKeyDown}
          className=" rounded-md ml-5 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 px-6 py-3 text-white font-medium text-sm tracking-wide transition-colors duration-200 whitespace-nowrap"
        >
          + Add
        </button>
      </div>
    </div>
  );
}
