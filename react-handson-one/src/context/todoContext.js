import { createContext, useContext } from "react";
export const todoContext = createContext({
  todos: [
    {
      id: 1,
      todoText: "Todo msg",
      completed: false,
    },
  ],
  addTodo: (todo) => {},
  editTodo: (id, todo) => {},
  deleteTodo: (id) => {},
  toggleComplete: (id) => {},
});

export const TodocontextProvider = todoContext;

export const usetodoContext = () => {
  return useContext(todoContext);
};
