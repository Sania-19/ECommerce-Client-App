import React from "react";
import { NavLink } from "react-router";
import {
  FiHome,
  FiBox,
  FiLayers,
  FiShoppingBag,
  FiUsers,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";

const SideBar = () => {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/admin",
      icon: <FiHome />,
      end: true,
    },

    {
      name: "Admin Management",
      path: "/admin/adminList",
      icon: <FiBox />,
    },

    {
      name: "Products",
      path: "/admin/products",
      icon: <FiBox />,
    },

    {
      name: "Product Details",
      path: "/admin/product-details",
      icon: <FiLayers />,
    },

    {
      name: "Categories",
      path: "/admin/categoryList",
      icon: <FiLayers />,
    },

    {
      name: "Orders",
      path: "/admin/orders",
      icon: <FiShoppingBag />,
    },

    {
      name: "Settings",
      path: "/admin/settings",
      icon: <FiSettings />,
    },
  ];

  return (
    <aside className="w-64 min-h-screen bg-[#1F4D3A] text-white px-4 py-6">
      {/* Logo */}

      <div className="mb-8 px-3">
        <p className="text-lg text-gray-300 mt-1">Admin Panel</p>
      </div>

      {/* Menu */}

      <nav>
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={index}>
              <NavLink
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `
                    flex
                    items-center
                    gap-3
                    px-3
                    py-2.5
                    rounded-lg
                    text-sm
                    transition-all

                    ${
                      isActive
                        ? "bg-white text-[#1F4D3A] font-medium"
                        : "text-gray-200 hover:bg-[#16382b]"
                    }
                    `
                }
              >
                <span className="text-lg">{item.icon}</span>

                <span>{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default SideBar;
