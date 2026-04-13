import React from "react";
import { useDispatch } from "react-redux";
import authService from "../../lib/auth";
import { logout } from "../../features/blog/authSlice";
function LogoutBtn() {
  const dispatch = useDispatch();
  const logoutHandler = async () => {
    try {
      await authService.logout();
      dispatch(logout());
    } catch (error) {
      console.log("Logout failed", error);
    }
  };
  return <button type="button">Logout</button>;
}

export default LogoutBtn;
