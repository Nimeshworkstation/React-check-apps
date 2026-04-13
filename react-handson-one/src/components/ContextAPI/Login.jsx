import React, { useContext, useId, useState } from "react";
import { UserContext } from "../../context/UserContext";
export default function Login() {
  const userId = useId();
  const passwordId = useId();
  const [username, setUsername] = useState("");
  const [Password, setPassword] = useState("");
  const { setUser } = useContext(UserContext);

  const handleClick = (e) => {
    e.preventDefault();
    setUser({ username, Password });
  };
  return (
    <div>
      <h2>Login</h2>
      <div className="p-1">
        <label htmlFor={userId}>UserName</label>
        <input
          className="w-full bg-amber-50 border border-gray-300 rounded-md py-2"
          type="text"
          name="username"
          id={userId}
          placeholder="Username"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
          }}
        />
      </div>
      <div className="p-1">
        <label htmlFor={passwordId}>Password</label>
        <input
          className="w-full bg-amber-50 border border-gray-300 rounded-md py-2"
          type="password"
          name="password"
          id={passwordId}
          placeholder="Password"
          value={Password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        />
      </div>
      <button
        onClick={handleClick}
        type="button"
        className="bg-green-400 max-w-full w-full self-center text-lg rounded-md px-3 py-1 mt-2 text-amber-50"
      >
        Submit
      </button>
    </div>
  );
}
