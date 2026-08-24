import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  FiMail,
  FiPhone,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowLeft,
  FiUserPlus,
} from "react-icons/fi";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";
import { createAdmin } from "../../services/auth-service";

const CreateAdmin = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const password = watch("password");

  const handleCreateAdmin = async (data) => {
    console.log("admin form data", data);

    try {
      setSubmitting(true);

      const formData = new FormData();

      formData.append("Email", data.email);
      formData.append("PhoneNo", data.phoneNo || "");
      formData.append("Password", data.password);
      formData.append("ConfirmPassword", data.confirmPassword);

      console.log('form dataaaa',formData);
      for (let pair of formData.entries()) {
        console.log(pair[0], pair[1]);
      }

      const response = await createAdmin(formData);

      console.log('response',response);
      console.log("Create Admin Response", response.data);

      toast.success("Admin created successfully");

      reset();

      navigate("/admin/adminList");
    } catch (error) {
      console.log("Create Admin Error", error);

      toast.error(
        error?.response?.data?.problemDetails?.title ||
          error?.response?.data?.message ||
          "Couldn't create admin. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="
            p-2
            rounded-lg
            hover:bg-gray-100
            transition
          "
        >
          <FiArrowLeft />
        </button>

        <div>
          <h1 className="text-xl font-semibold text-gray-800">Add Admin</h1>

          <p className="text-xs text-gray-500">
            Create a new admin account for the platform
          </p>
        </div>
      </div>

      {/* Form Card */}
      <div
        className="
          bg-white
          rounded-xl
          border
          border-gray-100
          shadow-sm
          p-6
        "
      >
        <form onSubmit={handleSubmit(handleCreateAdmin)} className="space-y-5">
          {/* Email */}
          <div>
            <label className="text-sm font-medium text-gray-700">Email</label>

            <div className="relative mt-2">
              <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />

              <input
                type="email"
                placeholder="admin@shopverse.com"
                className="
                  w-full
                  pl-9
                  pr-3
                  py-2.5
                  text-sm
                  border
                  rounded-lg
                  outline-none
                  focus:ring-2
                  focus:ring-[#1F4D3A]
                "
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address",
                  },
                })}
              />
            </div>

            {errors.email && (
              <p className="text-xs text-red-500 mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Phone Number
            </label>

            <div className="relative mt-2">
              <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />

              <input
                type="tel"
                placeholder="+91 98765 43210"
                className="
                  w-full
                  pl-9
                  pr-3
                  py-2.5
                  text-sm
                  border
                  rounded-lg
                  outline-none
                  focus:ring-2
                  focus:ring-[#1F4D3A]
                "
                {...register("phoneNo")}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Password
            </label>

            <div className="relative mt-2">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className="
                  w-full
                  pl-9
                  pr-9
                  py-2.5
                  text-sm
                  border
                  rounded-lg
                  outline-none
                  focus:ring-2
                  focus:ring-[#1F4D3A]
                "
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
              />

              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? (
                  <FiEyeOff className="text-sm" />
                ) : (
                  <FiEye className="text-sm" />
                )}
              </button>
            </div>

            {errors.password && (
              <p className="text-xs text-red-500 mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Confirm Password
            </label>

            <div className="relative mt-2">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />

              <input
                type={showConfirm ? "text" : "password"}
                placeholder="••••••••"
                className="
                  w-full
                  pl-9
                  pr-9
                  py-2.5
                  text-sm
                  border
                  rounded-lg
                  outline-none
                  focus:ring-2
                  focus:ring-[#1F4D3A]
                "
                {...register("confirmPassword", {
                  required: "Please confirm the password",
                  validate: (value) =>
                    value === password || "Passwords do not match",
                })}
              />

              <button
                type="button"
                onClick={() => setShowConfirm((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showConfirm ? (
                  <FiEyeOff className="text-sm" />
                ) : (
                  <FiEye className="text-sm" />
                )}
              </button>
            </div>

            {errors.confirmPassword && (
              <p className="text-xs text-red-500 mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="
              w-full
              flex
              items-center
              justify-center
              gap-2
              bg-[#1F4D3A]
              hover:bg-[#16382b]
              text-white
              text-sm
              py-3
              rounded-lg
              transition
              disabled:opacity-60
              disabled:cursor-not-allowed
            "
          >
            <FiUserPlus className="text-base" />
            {submitting ? "Creating..." : "Create Admin"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateAdmin;
