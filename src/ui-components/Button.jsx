import React, { useContext } from "react";
import { CartContext } from "../common/contexts/AppContext";
import { addToCart } from "../services/cart-service";

const Button = ({ product }) => {
  const [cartCount, setCartCount] = useContext(CartContext);

  const btnFunc = async () => {
    try {
      const model = {
        productDetailId: product.productDetailId,
        quantity: 1,
      };

      const response = await addToCart(model);
   console.log(response)
      if (response.isSuccess) {
        setCartCount((prev) => prev + 1);
        console.log("Added to cart");
      } else {
        alert(response.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <button
        onClick={btnFunc}
        className="w-full bg-transparent border border-green-700 text-green-700 hover:bg-green-700 hover:text-white text-sm py-2 rounded-lg font-medium transition duration-300"
      >
        Add To Cart
      </button>
    </div>
  );
};

export default Button;