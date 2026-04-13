import React, { useState } from "react";
import { UserContext } from "./UserContext";

export default function UserContextProvider({ children }) {
  const [user, setUser] = useState(null);
  return <UserContext value={{ user, setUser }}>{children}</UserContext>;
}
