import React, { useState } from "react";
import Style from "./Login.module.css";
import img from "../../assets/login.jpg";
import Logo from "../../Components/Logo/Logo";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import toast from "react-hot-toast";
import { LoaderCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const scheme = z
    .object({
      email: z.email("Invalid Email"),
      password: z
        .string()
        .regex(
          /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/,
          "Invalid Password"
        ),
    })

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(scheme),
  });

  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  async function signUp(values) {
    setIsLoading(true);
    try {
      const { data } = await axios.post(
        "https://linked-posts.routemisr.com/users/signin",
        values
      );
      setIsLoading(false);
      toast.success(data.message);
      navigate('/');
    } catch (error) {
      setIsLoading(false);
      toast.error(error.response.data.error)
    }
  }

  return (
    <>
      <div className="grid lg:grid-cols-2 bg-background-surface">
        <div className="lg:block hidden box relative min-h-screen bg-[url('./src/assets/login.jpg')] bg-cover bg-right rounded-r-4xl border-background-surface text-white p-18 shadow">
          <div className="relative h-full flex flex-col bg-black/30 backdrop-blur-sm p-10 rounded-3xl">
            <Logo className="self-start" />
            <div className="h-full content-center">
              <h4 className="text-5xl font-headlines font-semibold">
                Welcome back to Horizon
              </h4>
              <p className="my-5 text-balance font-light">
                Pick up where you left off in your digital world. Connect with friends, share your thoughts, and stay in the loop — all in a space made for the Arabic community.
              </p>
            </div>
            <p className="text-xl font-light">Don't have an Account? <Link className="font-semibold ml-2" to={'/register'}>Sign Up</Link></p>
          </div>
        </div>
        <div className="box min-h-screen text-white lg:p-18 p-9 lg:text-left text-center flex flex-col justify-center">
          <Logo className="lg:hidden mb-8" />
          <h4 className="text-4xl font-headlines font-semibold mb-5">
            Welcome Back 
          </h4>
          <form onSubmit={handleSubmit(signUp)} className="text-left">

            <label
              htmlFor="email"
              className="text-text-secondary inline-block mb-2 mt-4"
            >
              Email Address
            </label>
            <input
              {...register("email")}
              className="default-input"
              id="email"
              type="email"
              placeholder="johndoe@example.com"
            />
            {errors?.email && (
              <p className="text-red-500 mt-1">{errors?.email?.message}</p>
            )}

            <label
              htmlFor="password"
              className="text-text-secondary inline-block mb-2 mt-4"
            >
              Password
            </label>
            <input
              {...register("password")}
              className="default-input"
              id="password"
              type="password"
              placeholder="********"
            />
            {errors?.password && (
              <p className="text-red-500 mt-1">{errors?.password?.message}</p>
            )}

            <button className="cursor-pointer rounded-md p-2 mt-4 w-full bg-primary-orange flex justify-center items-center">
              {
                isLoading ? ( <LoaderCircle className="animate-spin" /> ) : ( 'Sign in' )
              }
            </button>

            <p className="lg:hidden mt-4 font-light">Don't have an Account? <Link className="font-semibold ml-2" to={'/Register'}>Sign Up</Link></p>
          </form>
          <hr className="border-b-1 border-divider my-5" />
          <p className="text-text-secondary text-sm">
            By Signing in, you agree to our Terms & Privacy Policy
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;
