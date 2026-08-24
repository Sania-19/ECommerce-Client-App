import React, { useContext, useEffect, useState } from "react";
import { CartContext, WishlistContext } from "./contexts/AppContext";

const ContextProvider = ({ children }) => {
  const[cartCount,setCartCount] = useState(0);
 useEffect(()=>{
    setCartCount(0)
 },[])
  return (
    <div>
      <CartContext.Provider value={[cartCount,setCartCount]}>
        <WishlistContext.Provider value="Hello Wishlist">
               {children}
        </WishlistContext.Provider>
      </CartContext.Provider>
    </div>
  );
};

export default ContextProvider;
