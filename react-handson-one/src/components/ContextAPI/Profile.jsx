import React, { useContext, useState } from "react";
import { UserContext } from "../../context/UserContext";
export default function Profile() {
  const { user } = useContext(UserContext);
  if (!user) return <div>Please log in</div>;
  return (
    <div>
      <h2>Profile</h2>
      <h3> Welcome {user.username}</h3>
    </div>
  );
}
