import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router";
import { Logo, Button } from "../components";
import authService from "../lib/auth";
import Input from "./Input";
export default function Signup() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const { register, handleSubmit } = useForm();
  const signup = async (data) => {
    setError("");
    try {
      const userData = await authService.createAccount(data);
      if (userData) {
        navigate("/login");
      }
    } catch (error) {
      setError(error);
    }
  };
  return (
    <div className="flex items-center justify-center">
      <div className="mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black">
        <Logo />
        <h2>Create to your account</h2>
      </div>
      <p>
        {" "}
        Already have account ?<Link to="/login">Login </Link>
      </p>
      {error && <p>{error}</p>}
      <form onSubmit={handleSubmit(signup)} method="post">
        <Input
          type="text"
          label="Name:"
          placeholder="Enter your Name "
          className="w-full"
          {...register("name", {
            required: "Name is required",
          })}
        />
        <Input
          type="email"
          label="Email:"
          placeholder="Enter your email "
          className="w-full"
          {...register("email", {
            required: "Email is required",
            validate: {
              checkvalue: (value) =>
                /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                "Email is not valid",
            },
          })}
        />
        <Input
          type="password"
          label="Password:"
          placeholder="Enter your password "
          className="w-full"
          {...register("password", {
            required: "Password is required",
          })}
        />
        <Button type="submit" className="w-full">
          Sign up
        </Button>
      </form>
    </div>
  );
}
