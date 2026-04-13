import React, { useState, useEffect } from "react";
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";
import { TodocontextProvider } from "../../context/todoContext";
function Index() {
  const [todos, setTodos] = useState([]);
  const addTodo = (todo) => {
    setTodos((prev) => {
      return [{ ...todo }, ...prev];
    });
  };
  const editTodo = (todo, id) => {
    setTodos((prevtodo) =>
      prevtodo.map((prev) => (id === prev.id ? todo : prev)),
    );
  };
  const deleteTodo = (id) => {
    setTodos((prevtodo) => prevtodo.filter((prev) => prev.id !== id));
  };
  const toggleComplete = (id) => {
    setTodos((prevtodo) =>
      prevtodo.map((prev) =>
        id === prev.id ? { ...prev, completed: !prev.completed } : prev,
      ),
    );
  };

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos"));
    if (todos && todos.length > 0) {
      setTodos(todos);
    }
  }, []);

  return (
    <div className="bg-pink-500 text-center  rounded-xl w-lg mx-auto mt-10 mb-3 pt-3 pb-3">
      <h2 className="text-amber-50 text-2xl p-2">Manage your Todo's </h2>
      <TodocontextProvider
        value={{ todos, addTodo, editTodo, deleteTodo, toggleComplete }}
      >
        <TodoForm />
        {todos.length > 0 ? (
          todos.map((todo) => {
            return <TodoItem key={todo.id} todo={todo} />;
          })
        ) : (
          <p className="text-white p-4">No todos yet. Add one above!</p>
        )}
      </TodocontextProvider>
    </div>
  );
}

export default Index;
