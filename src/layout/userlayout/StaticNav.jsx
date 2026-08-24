import React, { useContext, useState } from "react";
import { NavLink } from "react-router";
import {
  Search,
  ShoppingCart,
  ChevronDown,
  ShoppingBag,
  Heart,
  Store,
  House,
} from "lucide-react";
import { CartContext } from "../../common/contexts/AppContext";

const StaticNav = () => {
  const [showLoginDropdown, setShowLoginDropdown] = useState(false);
  const [showMoreDropdown, setShowMoreDropdown] = useState(false);
  const [cartCount,setCartCount] = useContext(CartContext);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between py-4 border-b border-gray-200">
          <li className="list-none">
            <NavLink
              to="/"
              className="flex items-center justify-center
                   w-9 h-9
                   rounded-full
                   hover:bg-[#1F4D3A]
                   transition-all
                   duration-300"
            >
              <House size={18} />
            </NavLink>
          </li>
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 mr-6">
            <div className="bg-[#1F4D3A] p-2 rounded-lg">
              <ShoppingBag size={18} className="text-white" />
            </div>

            <div className="leading-tight">
              <h2 className="text-base font-bold text-[#1F4D3A]">ECommerce</h2>

              <p className="text-[10px] text-[#1F4D3A]">Online Store</p>
            </div>
          </NavLink>

          {/* Search Bar */}
          <div className="relative flex-1 max-w-xl">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type="text"
              placeholder="Search for Products, Brands and More"
              className="
                w-full
                h-10
                pl-10
                pr-4
                text-sm
                border
                border-gray-300
                rounded-lg
                outline-none
                focus:ring-2
                focus:ring-blue-500
                focus:border-blue-500
              "
            />
          </div>

          {/* Right Menu */}
          <ul className="flex items-center gap-8 ml-8">
            {/* Login Dropdown */}
            <li
              className="relative"
              onMouseEnter={() => setShowLoginDropdown(true)}
              onMouseLeave={() => setShowLoginDropdown(false)}
            >
              <div className="flex items-center gap-1 cursor-pointer">
                <NavLink
                  to="/login"
                  onClick={() => setShowLoginDropdown(false)}
                  className="font-medium hover:text-[#1F4D3A] transition"
                >
                  Login
                </NavLink>

                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${
                    showLoginDropdown ? "rotate-180" : ""
                  }`}
                />
              </div>

              <div
                className={`absolute right-0 top-full mt-3 w-64 bg-white rounded-lg shadow-xl border border-gray-200 z-50 transition-all duration-300 ${
                  showLoginDropdown
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible translate-y-2"
                }`}
              >
                <div className="flex justify-between items-center p-4 border-b">
                  <span className="text-sm text-gray-600">New Customer?</span>

                  <NavLink
                    to="/signup"
                    onClick={() => setShowLoginDropdown(false)}
                    className="text-blue-600 font-semibold text-sm hover:text-[#1F4D3A] transition"
                  >
                    Sign Up
                  </NavLink>
                </div>

                <div className="py-2">
                  <NavLink
                    to="/profile"
                    onClick={() => setShowLoginDropdown(false)}
                    className="block px-4 py-3 text-sm hover:bg-gray-100"
                  >
                    My Profile
                  </NavLink>

                  <NavLink
                    to="/orders"
                    onClick={() => setShowLoginDropdown(false)}
                    className="block px-4 py-3 text-sm hover:bg-gray-100"
                  >
                    Orders
                  </NavLink>

                  <NavLink
                    to="/wishlist"
                    onClick={() => setShowLoginDropdown(false)}
                    className="block px-4 py-3 text-sm hover:bg-gray-100"
                  >
                    Wishlist
                  </NavLink>

                  <NavLink
                    to="/rewards"
                    onClick={() => setShowLoginDropdown(false)}
                    className="block px-4 py-3 text-sm hover:bg-gray-100"
                  >
                    Rewards
                  </NavLink>

                  <NavLink
                    to="/giftcards"
                    onClick={() => setShowLoginDropdown(false)}
                    className="block px-4 py-3 text-sm hover:bg-gray-100"
                  >
                    Gift Cards
                  </NavLink>
                </div>
              </div>
            </li>

            {/* More Dropdown */}
            <li
              className="relative"
              onMouseEnter={() => setShowMoreDropdown(true)}
              onMouseLeave={() => setShowMoreDropdown(false)}
            >
              <div className="flex items-center gap-1 cursor-pointer">
                <span className="font-medium hover:text-[#1F4D3A] transition">
                  More
                </span>

                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${
                    showMoreDropdown ? "rotate-180" : ""
                  }`}
                />
              </div>

              <div
                className={`absolute right-0 top-full mt-3 w-60 bg-white rounded-lg shadow-xl border border-gray-200 z-50 transition-all duration-300 ${
                  showMoreDropdown
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible translate-y-2"
                }`}
              >
                <div className="py-2">
                  <a
                    href="#"
                    className="block px-4 py-3 text-sm hover:bg-gray-100"
                  >
                    Notification Preferences
                  </a>

                  <a
                    href="#"
                    className="block px-4 py-3 text-sm hover:bg-gray-100"
                  >
                    Customer Care
                  </a>

                  <a
                    href="#"
                    className="block px-4 py-3 text-sm hover:bg-gray-100"
                  >
                    Advertise
                  </a>

                  <a
                    href="#"
                    className="block px-4 py-3 text-sm hover:bg-gray-100"
                  >
                    Download App
                  </a>

                  <a
                    href="#"
                    className="block px-4 py-3 text-sm hover:bg-gray-100"
                  >
                    Help Center
                  </a>
                </div>
              </div>
            </li>

            {/* Cart */}
            <NavLink
              to="/wishlist"
              className="flex flex-col items-center text-sm hover:text-[#1F4D3A] transition"
            >
              <Heart size={20} />
              <span>Wishlist</span>
            </NavLink>
            <li>
              <NavLink
                to="/cart"
                className="flex items-center gap-2 hover:text-[#1F4D3A] transition"
              >
                <div className="relative">
                  <ShoppingCart size={22} />

                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold">
                      {cartCount}
                    </span>
                  )}
                </div>

                <span className="font-medium">Cart</span>
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default StaticNav;
