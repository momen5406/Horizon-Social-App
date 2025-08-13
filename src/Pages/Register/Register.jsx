import React, { useState } from "react";
import Style from "./Register.module.css";
import svg from "../../assets/register.svg";
import Logo from "../../Components/Logo/Logo";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import toast from "react-hot-toast";
import { LoaderCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const scheme = z
    .object({
      name: z.string().min(3, "Minimum Length is 3"),
      email: z.email("Invalid Email"),
      password: z
        .string()
        .regex(
          /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/,
          "Password must have at least one small letter, one capital letter, one number and one symbol"
        ),
      rePassword: z.string(),
      dateOfBirth: z.coerce.date().refine((value) => {
        const currentYear = new Date().getFullYear();
        const userYear = value.getFullYear();
        if (currentYear - userYear >= 18) {
          return true;
        }
        return false;
      }, "User must be at at least 18 Years Old."),
      gender: z.enum(["male", "female"]),
    })
    .refine((values) => values.password === values.rePassword, {
      message: "Doesn't Match",
      path: ["rePassword"],
    });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
    resolver: zodResolver(scheme),
  });

  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  async function signUp(values) {
    setIsLoading(true);
    try {
      const { data } = await axios.post(
        "https://linked-posts.routemisr.com/users/signup",
        values
      );
      setIsLoading(false);
      toast.success("Accounted created Successfully");
      navigate("/login");
    } catch (error) {
      setIsLoading(false);
      toast.error(error.response.data.error);
    }
  }

  return (
    <>
      <div className="grid lg:grid-cols-2 bg-background-surface ">
        <div className="lg:block hidden box relative min-h-screen bg-[url('./src/assets/login.jpg')] bg-cover bg-right rounded-r-4xl border-background-surface text-white p-18">
          <div className="relative h-full flex flex-col bg-black/30 backdrop-blur-sm p-10 rounded-3xl">
            <Logo className="self-start" />
            <div className="h-full content-center">
              <h4 className="text-5xl font-headlines font-semibold">
                Why join Horizon?
              </h4>
              <p className="my-5 text-balance font-light">
                Horizon is your digital world, built for the Arabic community.
                Share your moments, meet new friends, and explore a space that
                feels like home.
              </p>
            </div>
            <p className="text-xl font-light">
              Already have an Account?{" "}
              <Link className="font-semibold ml-2" to={"/login"}>
                Sign in
              </Link>
            </p>
          </div>
        </div>
        <div className="box min-h-screen text-white lg:px-18 p-9 lg:text-left text-center flex flex-col justify-center">
          <Logo className="lg:hidden mb-8" />
          <h4 className="text-4xl font-headlines font-bold mb-5">
            Begin Your Journey
          </h4>
          <form onSubmit={handleSubmit(signUp)} className="text-left">
            <label
              htmlFor="name"
              className="text-text-secondary inline-block mb-2 mt-4"
            >
              Name
            </label>
            <input
              {...register("name")}
              className="default-input"
              id="name"
              type="text"
              placeholder="Joe Doe"
            />
            {errors?.name && (
              <p className="text-red-500 mt-1">{errors?.name?.message}</p>
            )}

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

            <label
              htmlFor="rePassword"
              className="text-text-secondary inline-block mb-2 mt-4"
            >
              Confirm Password
            </label>
            <input
              {...register("rePassword")}
              className="default-input"
              id="rePassword"
              type="password"
              placeholder="********"
            />
            {errors?.rePassword && (
              <p className="text-red-500 mt-1">{errors?.rePassword?.message}</p>
            )}

            <div className="grid grid-cols-2 gap-5">
              <div className="date">
                <label
                  htmlFor="dateOfBirth"
                  className="text-text-secondary inline-block mb-2 mt-4"
                >
                  Date of Birth
                </label>
                <input
                  {...register("dateOfBirth")}
                  className="default-input"
                  id="dateOfBirth"
                  type="date"
                />
                {errors?.dateOfBirth && (
                  <p className="text-red-500 mt-1">
                    {errors?.dateOfBirth?.message}
                  </p>
                )}
              </div>
              <div className="flex flex-col">
                <label
                  htmlFor="gender"
                  className="text-text-secondary inline-block mb-2 mt-4"
                >
                  Gender
                </label>
                <div className="flex items-center gap-5 h-full">
                  <div className="flex items-center gap-2">
                    <input
                      {...register("gender")}
                      type="radio"
                      name="gender"
                      id="male"
                      value="male"
                      className="hidden"
                    />
                    <span className="relative flex items-center justify-center w-5 h-5 bg-divider  rounded-full">
                      <span className="absolute w-3 h-3 rounded-full"></span>
                    </span>
                    <label className="text-text-secondary" htmlFor="male">
                      Male
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      {...register("gender")}
                      type="radio"
                      name="gender"
                      id="female"
                      value="female"
                      className="hidden"
                    />
                    <span className="relative flex items-center justify-center w-5 h-5 bg-divider  rounded-full">
                      <span className="absolute w-3 h-3 rounded-full"></span>
                    </span>
                    <label className="text-text-secondary" htmlFor="female">
                      Female
                    </label>
                  </div>
                </div>
                {errors?.gender && (
                  <p className="text-red-500 mt-1">{errors?.gender?.message}</p>
                )}
              </div>
            </div>

            <button className="cursor-pointer rounded-md p-2 mt-4 w-full bg-primary-orange flex justify-center items-center">
              {isLoading ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                "Create Account"
              )}
            </button>
            <p className="lg:hidden mt-4 font-light">
              Have an Account?{" "}
              <Link className="font-semibold ml-2" to={"/login"}>
                Sign In
              </Link>
            </p>
          </form>
          <hr className="border-b-1 border-divider my-5" />
          <p className="text-text-secondary text-sm">
            By signing up, you agree to our Terms & Privacy Policy
          </p>
        </div>
      </div>
    </>
  );
};

export default Register;
