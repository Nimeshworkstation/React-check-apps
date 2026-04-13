import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/blog/authSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});
