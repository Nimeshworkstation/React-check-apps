import { createSlice, nanoid } from "@reduxjs/toolkit";
import { act } from "react";

const initialState = {
  todos: [],
  todotext: "",
  todoId: null,
};

export const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      if (state.todoId != null) {
        const todo = state.todos.find((t) => t.id === state.todoId);
        if (todo) {
          todo.text = action.payload.todoText;
        }
        state.todoId = null;
        state.todotext = "";
      } else {
        state.todos.push({
          id: nanoid(),
          text: action.payload.todoText,
        });
      }
    },

    removeTodo: (state, action) => {
      const id = action.payload.id;
      state.todos = state.todos.filter((todo) => todo.id !== id);
    },
    editTodo: (state, action) => {
      console.log("slice");
      state.todotext = action.payload.todotext;
      state.todoId = action.payload.id;
    },
  },
});

export const { addTodo, removeTodo, editTodo } = todoSlice.actions;

export default todoSlice.reducer;
