import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router";
import { login as authLogin } from "../features/blog/authSlice";
import { Button, Input, Logo } from "./index";
import authService from "../lib/auth";
import { useForm } from "react-hook-form";
export default function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [error, setError] = useState("");
  const { register, handleSubmit } = useForm();
  const [data, setData] = useState("");

  const login = async (data) => {
    setError("");
    try {
      const session = await authService.login(data);
      if (session) {
        const userData = await authService.getCurrentUser();
        if (userData) {
          dispatch(authLogin(session));
          navigate("/");
        }
      }
    } catch (error) {
      setError(error);
    }
  };
  return (
    <div>
      <div>
        <div>
          <Logo />
          <h2>Sign in to your account</h2>
        </div>
        <p>
          {" "}
          Dont have account ?<Link to="/signup">Signup </Link>
        </p>
        {error && <p>{error}</p>}
        <form onSubmit={handleSubmit(login)} method="post" className="mt-8">
          <div className="space-y-5">
            <Input
              label="Email: "
              placeholder="Enter your email"
              type="email"
              {...register("email", {
                required: true,
                validate: {
                  matchPattern: (value) =>
                    /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                    "Email address must be valid",
                },
              })}
            />
          </div>
          <div className="space-y-5">
            <Input
              label="Password: "
              placeholder="Enter your Password"
              type="password"
              {...register("password", {
                required: "Password is required",
              })}
            />
            <Button type="submit" className="w-full">
              Sign in
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
