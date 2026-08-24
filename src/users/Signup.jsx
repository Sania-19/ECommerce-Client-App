import { DevTool } from "@hookform/devtools";
import React from "react";
import { useForm } from "react-hook-form";
import { signUp } from "../services/auth-Service";

const Signup = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    control
  } = useForm({
    defaultValues:{
      email:"",
      phoneNo:"",
      password:"",
      confirmPassword:""
    }
  });

  const handleSignup = async (formData) => {
    const response = await signUp(formData)
    console.log(formData)
    console.log("Signup Response", response)
  }
  return (
  <div className="min-h-screen  bg-gradient-to-br from-indigo-100 via-white to-purple-100 flex items-center justify-center px-4">
  <DevTool control={control} />

  <div className="w-full m-4 max-w-md bg-white shadow-2xl rounded-2xl p-6">
    <div className="text-center mb-6">
      <h2 className="text-2xl font-bold text-gray-800">
        Create Account
      </h2>
      <p className="text-xs text-gray-500 mt-1">
        Join us and get started today
      </p>
    </div>

    <form onSubmit={handleSubmit(handleSignup)} className="space-y-4">

      {/* Email */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1">
          Email
        </label>

        <input
          type="text"
          placeholder="Enter Email"
          className="w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: "Invalid email format",
            },
          })}
        />

        {errors.email && (
          <p className="text-red-500 text-xs mt-1">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Phone */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1">
          Phone Number
        </label>

        <input
          type="text"
          placeholder="Enter Phone Number"
          className="w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          {...register("phoneNo", {
            required: "Phone Number is required",
            pattern: {
              value: /^[0-9]{10}$/,
              message: "Phone Number must be 10 digits",
            },
          })}
        />

        {errors.phoneNo && (
          <p className="text-red-500 text-xs mt-1">
            {errors.phoneNo.message}
          </p>
        )}
      </div>

      {/* Password */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1">
          Password
        </label>

        <input
          type="password"
          placeholder="Enter Password"
          className="w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          })}
        />

        {errors.password && (
          <p className="text-red-500 text-xs mt-1">
            {errors.password.message}
          </p>
        )}
      </div>

      {/* Confirm Password */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1">
          Confirm Password
        </label>

        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          {...register("confirmPassword", {
            required: "Confirm Password is required",
            validate: (value) =>
              value === watch("password") || "Passwords do not match",
          })}
        />

        {errors.confirmPassword && (
          <p className="text-red-500 text-xs mt-1">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm py-2.5 rounded-lg font-medium transition"
      >
        Create Account
      </button>

      <p className="text-center text-xs text-gray-500">
        Already have an account?{" "}
        <span className="text-indigo-600 font-medium cursor-pointer hover:underline">
          Login
        </span>
      </p>
    </form>
  </div>
</div>
);
};

export default Signup;
