"use client"

import React from 'react'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { toggleCart, addItem, removeItem, incrementItem, decrementItem } from '@/store/slices/cartSlice'

import './cart.css'
import image01 from '../../../public/images/product/orange.png'


const Cart = () => {
    
    const { isCartOpen, cartItems } = useSelector(state=>state.cart);
    const dispatch = useDispatch();

    const handleCloseCart=(close)=>{
        dispatch(toggleCart(close));
    }

    const handleRemoveItem=(itemId)=>{
        dispatch(removeItem(itemId))
    }

    const handleIncrement=(itemId)=>{
        dispatch(incrementItem(itemId));
    }

    const handleDecrement=(itemId)=>{
        dispatch(decrementItem(itemId))
    }

    let cartQuantity = cartItems.length;

    let cartTotal = cartItems.map((item)=>(item.net_price*item.quantity)).reduce((prevValue,currentValue)=>prevValue+currentValue, 0)
    
    return (
        <>
        {
            isCartOpen && (
                <div id="cart">
                    <div className="cart_content">
                        <div className="cart_head">
                            <h2>Cart <small></small></h2>
                            <div title="Close" className="close_btn" onClick={()=>handleCloseCart(false)}>
                                <span>×</span>
                            </div>
                        </div>
                        <div className="cart_body">
                            {
                                cartItems.length > 0 ? (
                                    cartItems.map((item, index)=>{
                                        return (
                                            <div className="cart_items" key={index}>
                                                <figure className="m-0 cart_items_img">
                                                    <Image src={item.image} alt={item.name} width={200} height={200} />
                                                </figure>
                                                <div className="cart_items_info">
                                                    <h4 className="title">{item.name}</h4>
                                                    <h3 className="price">$ {item.net_price}  
                                                        <small>
                                                            <i> per { item.units.abbreviation }</i>
                                                        </small>
                                                    </h3>
                                                </div>
                                                <div className="cart_items_quantity">
                                                    <span onClick={()=>handleIncrement(item._id)}>+</span><b>{item.quantity}</b><span onClick={()=>handleDecrement(item._id)}>-</span>
                                                </div>
                                                <div title="Remove Item" className="cart_items_delete" onClick={()=>handleRemoveItem(item._id)}>
                                                    <span>×</span>
                                                </div>
                                            </div>
                                        )
                                    })

                                ) : (
                                    <div className="cart_empty">
                                        <h2>Your Cart Is Empty</h2>
                                    </div>
                                )
                            }
                        </div>
                        <div className="cart_foot">
                            <h3><small>Total:</small><b>$ {cartTotal.toFixed(2)}</b></h3>
                            {/* <button type="button" className="checkout_btn">Checkout</button> */}
                            <Link onClick={()=>handleCloseCart(false)} className="view_cart_btn" href="/cart">View Cart</Link>
                        </div>
                    </div>
                </div>
            )
        }
        </>
    );
};

export default Cart