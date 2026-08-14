import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isCartOpen: false,
    cartItems: [],
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        toggleCart(state, action){
            state.isCartOpen = action.payload;
        },
        addItem(state, action){
            const existingItems = state.cartItems.find((item)=>item.id === action.payload.id);

            if(existingItems){
                existingItems.quantity++;
            }else{
                state.cartItems.push(action.payload);
            }
        },
        removeItem(state, action){
            state.cartItems = state.cartItems.filter((item)=>item.id !== action.payload);
        },
        incrementItem(state, action){
            state.cartItems = state.cartItems.map((item)=>{
                if(item.id === action.payload){
                    item.quantity++;
                }
                return item;
            });
        },
        decrementItem(state, action){
            state.cartItems = state.cartItems.map((item)=>{
                if(item.id === action.payload){
                    item.quantity--;          
                }
                return item;
            }).filter((item)=>item.quantity !== 0);
        },
    },
});

export const { toggleCart, addItem, removeItem, incrementItem, decrementItem } = cartSlice.actions;
export default cartSlice.reducer;