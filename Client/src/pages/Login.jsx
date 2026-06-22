import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import Textbox from "../components/Textbox";
import Button from "../components/Button";
import { useDispatch, useSelector } from "react-redux";
import { setCredentials } from "../redux/slices/authSlice";

const Login = () => {
  const { user } = useSelector((state) => state.auth);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const submitHandler = async (data) => {
    dispatch(setCredentials(user));
  };
  console.log("Submit");
  console.log(user);
  useEffect(() => {
    // user && navigate("/dashboard");
    if (user) navigate("/dashboard");
  }, [user]);

  return (
    <div className="w-full min-h-screen flex items-center justify-center flex-col lg:flex-row bg-[#f3f4f6]">
      <div className="w-full md:w-auto flex gap-0 md:gap-40 flex-col md:flex-row items-center justify-center">
        {/* Left side */}
        <div className="h-full w-full lg:w-2/3 flex-col items-center justify-center"></div>
        <div className="w-full md:max-w-lg 2xl:max-w-3xl flex flex-col items-center justify-center gap-5 md:gap-y-10 2xl:-mt-20">
          {/* <span className="flex-1 gap-1 py-6 px-7 border rounded-full text-sm md:text-base border-gray-300 text-gray-300">
            Manage all your task in one place!
          </span> */}
          <span className="inline-flex items-center whitespace-nowrap p-2 border rounded-full text-sm md:text-base border-gray-300 text-gray-400 w-fit">
            Manage all your task in one place!
          </span>
          <p className="flex flex-col gap-0 md:gap-4 text-4xl md:text-6xl 2xl:text-7xl font-black text-center text-blue-700">
            <span className="whitespace-nowrap">Cloud-Based</span>
            <span className="whitespace-nowrap">Task Manager</span>
          </p>
          <div className="cell">
            <div className="circle rotate-in-up-left"></div>
          </div>
        </div>
        {/* Right side */}
        <div className="w-full md:w-1/3 p-4 md:p-1 flex flex-col justify-center items-center">
          <form
            onSubmit={handleSubmit(submitHandler)}
            className="form-container w-full md:w-100 flex flex-col gap-y-8 bg-white px-10 pt-14 pb-14"
          >
            <div className="">
              <div className="text-blue-600 text-3xl font-bold text-center">
                Welcome Back!
              </div>
              <p className="text-center text-base text-gray-700">
                Keep all your credential safe!
              </p>
            </div>

            <div className="flex flex-col gap-y-5">
              <Textbox
                placeholder="email@example.com"
                type="email"
                name="email"
                label="Email Address"
                className="w-full rounded-full"
                register={register("email", {
                  required: "Email address is required!",
                })}
                error={errors.email ? errors.email.message : ""}
              />
              <Textbox
                placeholder="Your Password"
                type="password"
                name="password"
                label="Password"
                className="w-full rounded-full"
                register={register("password", {
                  required: "Password is required!",
                })}
                error={errors.password ? errors.password.message : ""}
              />
              <span className="text-sm text-gray-500 hover:text-blue-600 hover:underline cursor-pointer">
                Forget Password?
              </span>
              <Button
                type="submit"
                label="Submit"
                className="w-full bg-blue-700 text-white rounded-full cursor-pointer"
              />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
