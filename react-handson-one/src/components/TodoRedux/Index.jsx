import React from "react";
import { store } from "../../app/Store";
import { Provider } from "react-redux";
import Todo from "./Todo";
export default function Index() {
  return (
    <Provider store={store}>
      <Todo />
    </Provider>
  );
}
