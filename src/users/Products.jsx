import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router";
import { getProductsByCatId } from "../services/product-service";
import { BASE_URL } from "../constants/app-urls";
import Button from "../ui-components/Button";

const Products = () => {
  const { catId } = useParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getProductsByCatId(catId);

      console.log("Products Response:", response);

      if (response?.isSuccess) {
        setProducts(response.data || []);
      } else {
        setProducts([]);
        setError(response?.message || "Unable to load products");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong while fetching products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (catId) {
      getProducts();
    }
  }, [catId]);

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-[1600px] mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            Explore Products
          </h1>

          {!loading && (
            <p className="text-gray-500 mt-1 text-sm">
              {products.length} Products Found
            </p>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {[...Array(10)].map((_, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow animate-pulse"
              >
                <div className="h-56 bg-gray-200"></div>

                <div className="p-3">
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded mb-2 w-2/3"></div>
                  <div className="h-3 bg-gray-200 rounded mb-1"></div>
                  <div className="h-3 bg-gray-200 rounded w-4/5"></div>

                  <div className="mt-4 h-5 bg-gray-200 rounded w-1/3"></div>

                  <div className="mt-4 h-9 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="flex flex-col items-center justify-center py-20">
            <h2 className="text-xl font-semibold text-red-600">{error}</h2>

            <button
              onClick={getProducts}
              className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Products */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Clickable Product */}
                <NavLink
                  to={`/products/details/${product.productDetailId}`}
                  className="block"
                >
                  {/* Image */}
                  <div className="relative bg-gray-50 h-56 p-3 cursor-pointer">
                    <img
                      src={`${BASE_URL}${product.filePath}`}
                      alt={product.brand}
                      className="w-full h-full object-contain"
                    />

                    {product.discount > 0 && (
                      <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-md font-semibold">
                        {product.discount}% OFF
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-3 cursor-pointer">
                    <h2 className="font-semibold text-gray-800 truncate">
                      {product.brand}
                    </h2>

                    <h3 className="text-sm text-gray-600 truncate">
                      {product.title}
                    </h3>

                    <p className="text-xs text-gray-500 mt-1 line-clamp-2 min-h-[32px]">
                      {product.description}
                    </p>

                    {/* Price */}
                    <div className="mt-3 flex items-center gap-2 flex-wrap">
                      <span className="text-lg font-bold text-gray-900">
                        ₹
                        {(
                          product.price -
                          (product.price * product.discount) / 100
                        ).toFixed(0)}
                      </span>

                      {product.discount > 0 && (
                        <>
                          <span className="text-xs text-gray-400 line-through">
                            ₹{product.price}
                          </span>

                          <span className="text-xs text-green-600 font-semibold">
                            {product.discount}% OFF
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </NavLink>

                {/* Add To Cart */}
                <div className="px-3 pb-3">
                  <Button product={product} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty */}
        {!loading && !error && products.length === 0 && (
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold text-gray-700">
              No Products Found
            </h2>

            <p className="text-gray-500 mt-2">
              Products for this category are currently unavailable.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;