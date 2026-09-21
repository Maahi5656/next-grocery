import { configureStore } from "@reduxjs/toolkit";

import cartReducer from './slices/cartSlice.js'

const store = configureStore({
    reducer: {
        cart: cartReducer,        
    },
});

store.subscribe(()=>{
    // subscribe() runs whenever the Redux state changes
    const cartItems = store.getState().cart.cartItems;

    localStorage.setItem('cartItems', JSON.stringify(cartItems));

});



export default store;