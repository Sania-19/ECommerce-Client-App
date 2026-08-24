import React, { useEffect, useState } from "react";
import { getActiveCategories } from "../services/category-service";
import { BASE_URL } from "../constants/app-urls";
import { NavLink, useNavigate } from "react-router";

const Home = () => {
  const [categories, setCategories] = useState([]);

  const getCategories = async () => {
    const response = await getActiveCategories();

    if (response.isSuccess) {
      setCategories(response.data);
    }
  };

  const navigate = useNavigate();

  useEffect(() => {
    getCategories();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section
        className="relative h-[450px] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 flex h-full items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-5xl font-bold mb-4">
              Discover Fashion & Lifestyle
            </h1>

            <p className="text-lg mb-6 text-gray-200">
              Explore the latest trends and shop your favourite collections.
            </p>

            <button 
             onClick={() => navigate("/products")} 
             className="bg-[#1F4D3A] hover:bg-[#2C624A] px-8 py-3 rounded-full font-medium transition duration-300">
              Shop Now
            </button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto py-12 px-4">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
          Shop By Categories
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {categories?.map((category) => (
            <NavLink
              key={category.id}
              to={`/products/${category.id}`}
              className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="h-40 overflow-hidden">
                <img
                  src={BASE_URL + category.filePath}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-4 text-center">
                <h3 className="font-semibold text-gray-800 group-hover:text-[#1F4D3A] transition">
                  {category.name}
                </h3>
              </div>
            </NavLink>
          ))}
        </div>
      </section>

      {/* Promotional Cards */}
      <section className="max-w-7xl mx-auto pb-12 px-4">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
          Trending Collections
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="relative rounded-3xl overflow-hidden h-72">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b"
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-end p-6">
              <h3 className="text-white text-2xl font-bold">
                Women's Fashion
              </h3>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden h-72">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f"
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-end p-6">
              <h3 className="text-white text-2xl font-bold">
                Summer Collection
              </h3>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden h-72">
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b"
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-end p-6">
              <h3 className="text-white text-2xl font-bold">
                New Arrivals
              </h3>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;