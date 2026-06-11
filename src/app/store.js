import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice";

export const store = configureStore({       //creates the Redux store that holds your application's state
    reducer: {
        cart: cartReducer,
    },
});

store.subscribe(() => {
    localStorage.setItem(
        "cartItems",
        JSON.stringify(store.getState().cart.cartItems)
    );
});