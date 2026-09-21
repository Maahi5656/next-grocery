import { createSlice } from "@reduxjs/toolkit";

const getInitialCartItems=()=>{
    
    // localStorage doesn't exist on the server
    // therefore we first check whether window exists
    if(typeof window === "undefined"){
        // Currently on the server
        return [];
    }

    const savedCartItems = localStorage.getItem("cartItems");

    if(savedCartItems){
        //Convert the JSON string back to JavaScript Array
        return JSON.parse(savedCartItems);
    }

    return [];
}

const initialState = {
    isCartOpen: false,
    // cartItems: [],
    cartItems: getInitialCartItems(),
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        toggleCart(state, action){ 
            state.isCartOpen = action.payload;
        },
        addItem(state, action){
            const product = action.payload;
            const existingItems = state.cartItems.find((item)=>item._id === product._id);

            if(existingItems){
                existingItems.quantity++;
            }else{
                // state.cartItems.push(action.payload);
                state.cartItems.push({
                    ...product,
                    quantity: 1,
                });
            }
        },
        removeItem(state, action){
            state.cartItems = state.cartItems.filter((item)=>item._id !== action.payload);
        },
        incrementItem(state, action){
            state.cartItems = state.cartItems.map((item)=>{
                if(item._id === action.payload){
                    item.quantity++;
                }
                return item;
            });
        },
        decrementItem(state, action){
            state.cartItems = state.cartItems.map((item)=>{
                if(item._id === action.payload){
                    item.quantity--;          
                }
                return item;
            }).filter((item)=>item.quantity !== 0);
        },
    },
});

export const { toggleCart, addItem, removeItem, incrementItem, decrementItem } = cartSlice.actions;
export default cartSlice.reducer;