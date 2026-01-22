import React, { useState } from "react";
import { Input, Btn, Logo } from "./";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logIn as authLogin } from "../store/authSlice";
import authservice from "../appwrite/auth";
import { useForm } from "react-hook-form";

function Login() {
  const { register, handleSubmit } = useForm();
  const [error, setError] = useState();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const login = async (data) => {
    setError("");
    try {
      const session = await authservice.loginAccount(data);
      if (session) {
        const userData = await authservice.getCurrentUser();
        if (userData) dispatch(authLogin(userData));
        navigate("/");
      }
    } catch (error) {
      setError(error.message);
    }
  };
  //   const handleSubmit = (e) => {
  //     e.preventDefault();
  //   };
  return (
    <div className="flex items-center justify-center w-full">
      <div
        className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}
      >
        <div className="mb-2 flex justify-center">
          <span className="inline-block w-full max-w-\[100px]\">
            <Logo width="100%" />
          </span>
        </div>
        <div>
          <h2 className="text-center text-2xl font-bold leading-tight">
            Sign in to your account
          </h2>
          <p className="mt-2 text-center text-base text-black/60">
            Don't have any account?
            <Link
              to={"/signup"}
              className="font-medium text-primary transition-all duration-200 hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </div>
        {error && <p className="text-red-600 mt-8 text-center">{error}</p>}
        <form onSubmit={handleSubmit(login)} className="mt-8">
          <div className="space-y-5">
            <Input
              label="Email"
              type="email"
              className=""
              placeholder="Enter Email"
              {...register("email", {
                required: true,
                validate: {
                  matchPattern: (value) =>
                    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) ||
                    "Email Invalid",
                },
              })}
            />
            <Input
              label="Password"
              type="password"
              className=""
              placeholder="Enter Password"
              {...register("password", {
                required: true,
              })}
            />
            <Btn type="submit" className="w-full">
              Sign In
            </Btn>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
