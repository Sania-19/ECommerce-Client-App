import React from "react";
import { NavLink } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-[#1F4D3A] text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Logo & About */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-3">
              🛍 Ecommerce
            </h2>
            <p className="text-sm leading-6">
              Your one-stop destination for quality products at
              affordable prices. Shop with confidence and enjoy a
              seamless online shopping experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              Quick Links
            </h3>

            <ul className="space-y-2">
              <li>
                <NavLink
                  to="/"
                  className="hover:text-indigo-400 transition"
                >
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/about"
                  className="hover:text-indigo-400 transition"
                >
                  About
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/products"
                  className="hover:text-indigo-400 transition"
                >
                  Products
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              Contact Us
            </h3>

            <p>Email: support@ecommerce.com</p>
            <p>Phone: +91 98765 43210</p>
            <p>Address: India</p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-700 mt-8 pt-6 text-center text-sm">
          © {new Date().getFullYear()} Ecommerce. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;