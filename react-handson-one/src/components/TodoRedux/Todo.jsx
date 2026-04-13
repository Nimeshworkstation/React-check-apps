import React from "react";
import { useDispatch, useSelector } from "react-redux";
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";
import { editTodo } from "../../features/TodoRedux/todoSlice";
export default function Todo() {
  const todos = useSelector((state) => state.todo.todos);
  const dispatch = useDispatch();

  return (
    <div className="bg-teal-500 text-center  rounded-xl w-lg mx-auto mt-10 mb-3 pt-3 pb-3">
      Todo Using Redux Toolkit
      <TodoForm />
      {todos.length > 0
        ? todos.map((todo) => {
            return <TodoItem key={todo.id} todo={todo} />;
          })
        : "Nothing there"}
    </div>
  );
}
