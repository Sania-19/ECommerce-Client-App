import React from "react";
import { useForm } from "react-hook-form";
import { login, testService } from "../services/auth-Service";
import { NavLink, useNavigate } from "react-router";
import { ECommerce_Auth_Token } from "../constants/storageNames";
import { jwtDecode } from "jwt-decode";

const Login = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleLogin = async (formData) => {
    try {
      // console.log("dataaaa", formData);

      const response = await login(formData);

      // console.log("login response", response);

      const token = response.data.data;

      console.log("tokennnn", token);

      localStorage.setItem(ECommerce_Auth_Token, token);

      const decodedToken = jwtDecode(token);

      console.log("Decoded Token", decodedToken);

      const role =
        decodedToken[
          "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
        ];

      const userRole = decodedToken.UserRole;
      console.log("User Role:", userRole);

      if (userRole === "Admin" || userRole=="SuperAdmin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.log("Login Error:", error);
    }
  };

  const testClick = async () => {
    const response = await testService();

    console.log("Users", response.data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div
        className="
        w-full
        max-w-sm
        bg-white
        rounded-xl
        border
        border-gray-200
        shadow-sm
        p-7
      "
      >
        <div className="text-center mb-7">
          <div
            className="
              w-12
              h-12
              mx-auto
              flex
              items-center
              justify-center
              rounded-full
              bg-[#1F4D3A]
              text-white
              font-bold
              text-xl
              mb-4
            "
          >
            S
          </div>

          <h1
            className="
            text-2xl
            font-semibold
            text-gray-800
          "
          >
            Welcome Back
          </h1>

          <p
            className="
            text-sm
            text-gray-500
            mt-1
          "
          >
            Login to continue shopping
          </p>
        </div>

        <button
          onClick={testClick}
          className="
            hidden
          "
        >
          Test
        </button>

        <form className="space-y-4" onSubmit={handleSubmit(handleLogin)}>
          <div>
            <label
              className="
                block
                text-xs
                font-medium
                text-gray-600
                mb-1
              "
            >
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="
                w-full
                px-3
                py-2.5
                text-sm
                border
                border-gray-300
                rounded-lg
                outline-none
                focus:border-[#1F4D3A]
                focus:ring-1
                focus:ring-[#1F4D3A]
              "
              {...register("email", {
                required: {
                  value: true,
                  message: "Email is required",
                },
              })}
            />

            {errors?.email && (
              <span className="text-xs text-red-500">
                {errors.email.message}
              </span>
            )}
          </div>

          <div>
            <label
              className="
                block
                text-xs
                font-medium
                text-gray-600
                mb-1
              "
            >
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              className="
                w-full
                px-3
                py-2.5
                text-sm
                border
                border-gray-300
                rounded-lg
                outline-none
                focus:border-[#1F4D3A]
                focus:ring-1
                focus:ring-[#1F4D3A]
              "
              {...register("password", {
                required: "Password is required",
              })}
            />

            {errors?.password && (
              <span className="text-xs text-red-500">
                {errors.password.message}
              </span>
            )}
          </div>

          <div
            className="
            flex
            items-center
            justify-between
            text-xs
          "
          >
            <label
              className="
              flex
              items-center
              gap-2
              text-gray-500
            "
            >
              <input type="checkbox" className="accent-[#1F4D3A]" />
              Remember me
            </label>

            <NavLink
              to="/forgot-password"
              className="
                text-[#1F4D3A]
                hover:underline
                font-medium
              "
            >
              Forgot Password?
            </NavLink>
          </div>

          <button
            type="submit"
            className="
              w-full
              bg-[#1F4D3A]
              text-white
              py-2.5
              rounded-lg
              text-sm
              font-medium
              hover:bg-[#16382B]
              transition
            "
          >
            Log In
          </button>
        </form>

        <p
          className="
          text-center
          text-sm
          text-gray-500
          mt-6
        "
        >
          Don't have an account?{" "}
          <NavLink
            to="/register"
            className="
              text-[#1F4D3A]
              font-semibold
              hover:underline
            "
          >
            Sign Up
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default Login;
