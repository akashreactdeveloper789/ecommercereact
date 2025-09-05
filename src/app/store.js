import { configureStore } from "@reduxjs/toolkit";
import productReducer from '../features/products/ProductSlice';
import cartReducer from '../features/cart/cartslice';



export const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer
  },
});
