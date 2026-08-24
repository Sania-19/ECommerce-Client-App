import React, { useEffect, useState } from "react";
import { NavLink } from "react-router";
import { BASE_URL } from "../../constants/app-urls";
import { getActiveCategories } from "../../services/category-service";

const DynamicNav = () => {
  const [categories, setCategories] = useState([]);

  const getAllNavItems = async () => {
    const response = await getActiveCategories();

    if (response.isSuccess) {
      setCategories(response.data);
    }
     console.log('Full response',response)
  };

  useEffect(() => {
    getAllNavItems();
  }, []);

  return (
    <div className="bg-[#1F4D3A] border-b border-[#2C624A] shadow-sm">

      <div className="max-w-7xl mx-auto px-2">
        <div className="flex items-center justify-center gap-6 py-2 overflow-x-auto scrollbar-hide">
          
          {categories?.map((category) => (
            <NavLink
              key={category.id}
              to={`/products/${category.id}`}
              className="group flex flex-col items-center min-w-[60px]"
            >
              {/* Category Image */}
              <div className="overflow-hidden rounded-full border border-white/20">
                <img
                  src={BASE_URL + category.filePath}
                  alt={category.name}
                  className="
                    w-10
                    h-10
                    object-cover
                    rounded-full
                    transition-transform
                    duration-300
                    group-hover:scale-110
                  "
                />
              </div>

              {/* Category Name */}
              <span
                className="
                  mt-1
                  text-[10px]
                  font-medium
                  text-white
                  whitespace-nowrap
                  transition
                  duration-300
                  group-hover:text-yellow-300
                "
              >
                {category.name}
              </span>

              {/* Hover Underline */}
              <div
                className="
                  h-[1.5px]
                  w-0
                  bg-yellow-300
                  transition-all
                  duration-300
                  group-hover:w-full
                "
              />
            </NavLink>
          ))}

        </div>
      </div>
    </div>
  );
};

export default DynamicNav;