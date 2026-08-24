import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getProductDetailsByPdId } from "../services/product-details-service";
import { BASE_URL } from "../constants/app-urls";

const ProductDetails = () => {
  const { pdid } = useParams();

  const [product, setProduct] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const getProductdetials = async () => {
    try {
      const response = await getProductDetailsByPdId(pdid);
     console.log(response)
      if (response?.isSuccess) {
        setProduct(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getProductdetials();
  }, []);

  if (!product) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="w-12 h-12 border-4 border-green-900 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const images = product.appFiles || [];

  const finalPrice = product.price - (product.price * product.discount) / 100;

  const nextImage = () => {
    setCurrentImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-2 gap-8 bg-white rounded-2xl p-5 shadow-sm border">
        {/* Left Side */}
        <div>
          <div className="relative bg-gray-50 rounded-xl overflow-hidden border">
            <img
              src={`${BASE_URL}${images[currentImage]?.filePath}`}
              alt={product.title}
              className="w-full h-[350px] object-contain"
            />

            {images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white shadow-md p-2 rounded-full"
                >
                  <ChevronLeft size={18} />
                </button>

                <button
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white shadow-md p-2 rounded-full"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          <div className="flex gap-2 mt-3">
            {images.map((img, index) => (
              <img
                key={index}
                src={`${BASE_URL}${img.filePath}`}
                alt=""
                onClick={() => setCurrentImage(index)}
                className={`w-16 h-16 object-cover rounded-lg cursor-pointer border-2 transition ${
                  currentImage === index
                    ? "border-green-900"
                    : "border-gray-200"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right Side */}
        <div className="flex flex-col justify-center">
          <p className="text-sm font-medium text-green-900 mb-1">
            {product.brand}
          </p>

          <h1 className="text-2xl font-bold text-gray-800 leading-tight">
            {product.title}
          </h1>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-3xl font-bold text-gray-900">
              ₹{finalPrice.toFixed(0)}
            </span>

            <span className="text-lg text-gray-400 line-through">
              ₹{product.price}
            </span>

            <span className="text-sm font-semibold text-green-700">
              {product.discount}% OFF
            </span>
          </div>

          <div className="mt-5">
            <h3 className="text-base font-semibold text-gray-800 mb-2">
              Description
            </h3>

            <p className="text-gray-600 text-sm leading-7">
              {product.description}
            </p>
          </div>

          {/* Quantity */}
          <div className="mt-6 flex items-center gap-3">
            <label className="text-base font-semibold text-gray-800">
              Quantity:
            </label>

            <select
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-32 px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-green-900"
            >
              {Array.from(
                { length: product.quantity },
                (_, index) => index + 1,
              ).map((qty) => (
                <option key={qty} value={qty}>
                  {qty}
                </option>
              ))}
            </select>

            <span className="text-sm text-gray-500">
              {product.quantity} available
            </span>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-8">
            <button className="flex-1 border-2 border-green-900 text-green-900 py-3 rounded-xl font-semibold hover:bg-green-900 hover:text-white transition-all">
              Add To Cart
            </button>

            <button className="flex-1 bg-green-900 text-white py-3 rounded-xl font-semibold hover:bg-green-800 transition-all">
              Buy Now
            </button>
          </div>

          {/* Extra Info */}
          <div className="mt-6 border-t pt-4">
            <div className="flex justify-between text-sm py-1">
              <span className="text-gray-500">Unit</span>
              <span className="font-medium text-gray-800">{product.units}</span>
            </div>

            <div className="flex justify-between text-sm py-1">
              <span className="text-gray-500">Brand</span>
              <span className="font-medium text-gray-800">{product.brand}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
