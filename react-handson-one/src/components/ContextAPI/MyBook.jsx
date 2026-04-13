import React, { useContext } from "react";
import Login from "./Login";
import Profile from "./Profile";
import { UserContext } from "../../context/UserContext";
export default function () {
  const { user } = useContext(UserContext);

  return (
    <div className="mx-auto bg-indigo-500 p-8 mt-7 max-w-lg rounded-xl w-full">
      {!user && <Login />}
      {user && <Profile />}
    </div>
  );
}
