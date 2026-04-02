import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../assets/features/product/productSlice"
import cartReducer from "../assets/features/cart/cartSlice"
export const store = configureStore({

    reducer:{
        cart:cartReducer,
        product:productReducer
    }
})