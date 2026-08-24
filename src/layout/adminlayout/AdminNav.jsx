import React from "react";
import {
  FiSearch,
  FiBell,
  FiLogOut,
  FiUser,
} from "react-icons/fi";

const AdminNav = () => {
  return (
    <nav className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between">

      {/* Left Section */}
      <div className="flex items-center gap-4">

        <h2 className="text-xs font-semibold text-[#1F4D3A] tracking-wide">
          ECommerce
        </h2>

        <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-3 py-2 w-72">
          <FiSearch className="text-gray-400 text-sm" />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent ml-2 text-sm outline-none w-full placeholder:text-gray-400"
          />
        </div>

      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">

        {/* Notification */}

        <button className="relative p-2 rounded-lg hover:bg-gray-100 transition">

          <FiBell className="text-xl text-gray-600" />

          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>

        </button>

        {/* Admin Info */}

        <div className="flex items-center gap-3">

          <div className="h-10 w-10 rounded-full bg-[#1F4D3A] flex items-center justify-center">

            <FiUser className="text-white text-lg" />

          </div>

          <div className="hidden sm:block">

            <p className="text-xs text-gray-500">
              Welcome
            </p>

            <p className="text-sm font-medium text-gray-800">
              Admin
            </p>

          </div>

        </div>

        {/* Logout */}

        <button className="flex items-center gap-2 bg-[#1F4D3A] hover:bg-[#16382b] transition text-white text-sm px-4 py-2 rounded-lg">

          <FiLogOut />

          Logout

        </button>

      </div>

    </nav>
  );
};

export default AdminNav;