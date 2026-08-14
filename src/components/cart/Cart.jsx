import React from 'react'

import Image from 'next/image'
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

    let cartTotal = cartItems.map((item)=>(item.price*item.quantity)).reduce((prevValue,currentValue)=>prevValue+currentValue, 0)
    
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
                                                    <Image src={item.image} alt={item.name} />
                                                </figure>
                                                <div className="cart_items_info">
                                                    <h4 className="title">{item.name}</h4>
                                                    <h3 className="price">$ {item.price} <small><i>per unit</i></small></h3>
                                                </div>
                                                <div className="cart_items_quantity">
                                                    <span onClick={()=>handleIncrement(item.id)}>+</span><b>{item.quantity}</b><span onClick={()=>handleDecrement(item.id)}>-</span>
                                                </div>
                                                <div title="Remove Item" className="cart_items_delete" onClick={()=>handleRemoveItem(item.id)}>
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
                            {/* <div className="cart_items">
                                <figure className="cart_items_img">
                                    <Image src={image01} alt="cat1" />
                                </figure>
                                <div className="cart_items_info">
                                    <h4>Headphone</h4>
                                    <h3 className="price">$ 500</h3>
                                </div>
                                <div className="cart_items_quantity">
                                    <span>−</span><b>1</b><span>+</span>
                                </div>
                                <div title="Remove Item" className="cart_items_delete">
                                    <span>×</span>
                                </div>
                            </div> */}
                        </div>
                        <div className="cart_foot">
                            <h3><small>Total:</small><b>$ {cartTotal}</b></h3>
                            <button type="button" className="checkout_btn">Checkout</button>
                        </div>
                    </div>
                </div>
            )
        }
        </>
    );
};

export default Cart