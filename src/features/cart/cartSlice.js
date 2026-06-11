import { createSlice } from "@reduxjs/toolkit";

const loadCartFromStorage = () => {
    try {
        const cart = localStorage.getItem("cartItems");
        return cart ? JSON.parse(cart) : [];
    } catch {
        return [];
    }
};

const initialState = {
    cartItems: loadCartFromStorage(),
};

const cartSlice = createSlice({
    name: "cart",                        //slice name
    initialState,
    reducers: {                         //Reducers are functions that update state
        addToCart: (state, action) => {
            const product = action.payload;

            const exists = state.cartItems.find(item => item._id === product._id)   //Check whether the product already exists in the cart

            if (exists) {
                exists.quantity += 1;    //If the item is already in the cart → increase quantity
            } else {
                state.cartItems.push({       //If the item is not in the cart → add it with quantity 1
                    ...product,
                    quantity: 1,
                })
            }
        },

        increaseQty: (state, action) => {
            const item = state.cartItems.find(item => item._id === action.payload);

            if (item) item.quantity += 1;
        },

        decreaseQty: (state, action) => {
            const item = state.cartItems.find(item => item._id === action.payload);

            if (!item) return;

            if (item.quantity === 1) {
                state.cartItems = state.cartItems.filter(
                    i => i._id !== action.payload
                );
            } else {
                item.quantity -= 1;
            }
        },

        removeFromCart: (state, action) => {
            state.cartItems = state.cartItems.filter(item => item._id !== action.payload)
        },

        clearCart: (state) => {
            state.cartItems = [];
        },
    },
});

export const {
    addToCart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

