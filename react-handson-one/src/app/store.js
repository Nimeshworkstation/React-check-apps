import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../features/TodoRedux/todoSlice";
export const store = configureStore({
  reducer: {
    todo: todoReducer,
  },
});
