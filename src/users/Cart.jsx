import React, { useEffect, useState } from "react";
import { BASE_URL } from "../constants/app-urls";
import { getCartWithItems } from "../services/cart-service";

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  const getCart = async () => {
    try {
      const response = await getCartWithItems();

      console.log(response);

      if (response.isSuccess && response.data.length > 0) {
        setCart(response.data[0]);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCart();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h2 className="text-2xl font-semibold text-[#1F4D3A]">
          Loading Cart...
        </h2>
      </div>
    );
  }

  if (!cart || cart.cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center">
        <h1 className="text-4xl font-bold text-[#1F4D3A]">
          Your Cart is Empty
        </h1>

        <p className="text-gray-500 mt-3">
          Looks like you haven't added anything yet.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10">
      <div className="max-w-7xl mx-auto px-5">

        <h1 className="text-4xl font-bold text-[#1F4D3A] mb-8">
          Shopping Cart
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Cart Items */}

          <div className="lg:col-span-2 space-y-6">

            {cart.cartItems.map((item) => (
              <div
                key={item.cartItemId}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-5 flex gap-6"
              >

                <div className="w-40 h-40 bg-gray-100 rounded-xl flex justify-center items-center">
                  <img
                    src={`${BASE_URL}${item.filePath}`}
                    alt={item.title}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex-1">

                  <h2 className="text-2xl font-bold text-gray-800">
                    {item.title}
                  </h2>

                  <p className="text-gray-500 mt-1">
                    {item.brand}
                  </p>

                  <div className="flex items-center gap-3 mt-4">

                    <span className="text-3xl font-bold text-[#1F4D3A]">
                      ₹{item.finalPrice}
                    </span>

                    <span className="line-through text-gray-400">
                      ₹{item.price}
                    </span>

                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-sm font-semibold">
                      {item.discount}% OFF
                    </span>

                  </div>

                  <div className="mt-5 flex items-center gap-3">

                    <span className="font-semibold">
                      Quantity
                    </span>

                    <div className="border border-[#1F4D3A] rounded-lg px-4 py-1 font-semibold">
                      {item.quantity}
                    </div>

                  </div>

                </div>

              </div>
            ))}

          </div>

          {/* Price Details */}

          <div>

            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">

              <h2 className="text-2xl font-bold text-[#1F4D3A] border-b pb-4">
                Price Details
              </h2>

              <div className="flex justify-between mt-6 text-lg">
                <span>Total Products</span>

                <span>{cart.cartItems.length}</span>
              </div>

              <div className="flex justify-between mt-4 text-lg">
                <span>Delivery Charges</span>

                <span className="text-green-600 font-semibold">
                  FREE
                </span>
              </div>

              <hr className="my-5" />

              <div className="flex justify-between text-2xl font-bold">

                <span>Total Amount</span>

                <span className="text-[#1F4D3A]">
                  ₹{cart.totalAmount}
                </span>

              </div>

              <button className="mt-8 w-full bg-[#1F4D3A] hover:bg-[#17382b] text-white py-4 rounded-xl font-semibold text-lg transition duration-300">
                Proceed to Checkout
              </button>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Cart;