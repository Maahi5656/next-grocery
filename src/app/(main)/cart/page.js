"use client"

import React from 'react'

import Image from 'next/image'
import Link from 'next/link'
import { useDispatch, useSelector } from 'react-redux'

import { toggleCart, addItem, removeItem, incrementItem, decrementItem } from '@/store/slices/cartSlice'

import './style.css'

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

    let cartTotal = cartItems.map((item)=>(item.net_price*item.quantity)).reduce((prevValue,currentValue)=>prevValue+currentValue, 0);
    let taxAmount = 0;
    let deliveryCost = 0;

    const submitCart=()=>{

    }

    return (
        <>
            <section className="products-banner">
                <div className="products-banner-content">
                    <div className="container text-center">
                        <h4>Cart</h4>
                    </div>
                </div>
            </section>
            <section className='cart-section'>
                <div className="container">
                    <div className='cart'>
                        <div className="cartItems">
                            <div className='section-title'>
                                <h2><u>Your Cart Items</u></h2>
                            </div>
                            <br />
                            {
                                cartItems.length > 0 ? (
                                    cartItems.map((cartItem, index)=>{
                                        return (
                                            <div className='cartItem' key={index}>    
                                                <Image src={cartItem.image} width={200} height={200} alt={cartItem.name} />
                                                <div className="description">
                                                    <h2>
                                                        <b>{ cartItem.name }</b>
                                                    </h2>
                                                    <p>Price : ${ cartItem.net_price }</p>
                                                    <div className="countHandler">
                                                        <button onClick={()=>handleDecrement(cartItem._id)}>-</button>
                                                        <input type="number" value={cartItem.quantity} min="1" readOnly/>
                                                        <button onClick={()=>handleIncrement(cartItem._id)}>+</button>
                                                    </div>
                                                </div>
                                                <div className='delete-item' onClick={()=>handleRemoveItem(cartItem._id)}>
                                                    <div title="Close" className="close_btn">
                                                        <span>
                                                            <Image className='deleteIcon' src='/images/trash-can.png' width={5} height={5} alt="delete-icon" />
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>                                           
                                        )
                                    })
                                ) : (
                                    <div className='cartItem'> 
                                        <p className='m-0 p-0'>Cart Empty</p>
                                    </div>
                                )
                            }

                        </div>
                        <div className="checkout">
                            <form className='checkoutForm' onSubmit={submitCart}>
                                <h2>
                                    <u>Order Summary</u>
                                </h2>
                                <table>
                                    <tbody>
                                    <tr>
                                        <td>
                                            <small>Subtotal ({cartItems.length} items)</small>
                                        </td>
                                        <td>
                                            <small><b>$ { cartTotal.toFixed(2) }</b></small>
                                            <input type="hidden" name="cart_total" value={ cartTotal.toFixed(2) } />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <small>Delivery Cost</small>
                                        </td>
                                        <td>
                                            <small>$ {deliveryCost}</small>
                                            <input type="hidden" name="delivery_cost" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <small>Estimated Tax</small>
                                        </td>
                                        <td>
                                            <small>$ {taxAmount}</small>
                                            <input type="hidden" name="tax_amount" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <small>Enter Prom Code <br/>(if available):</small>
                                        </td>

                                        <td>
                                            <input type="text" placeholder='promo code...' name="promo_code" style={{"margin": 0}} />
                                        </td>
                                    </tr>
                                    </tbody>
                                    <tfoot>
                                        <tr>
                                            <td>
                                                <h2>Total</h2>
                                            </td>
                                            <td>
                                                <b>$ {(cartTotal+deliveryCost+taxAmount).toFixed(2)}</b>
                                            </td>
                                        </tr>
                                    </tfoot>
                                </table>
                                <Link href='/products' className='button'>Continue Shopping</Link>
                                <Link href='/billing' className='button'>Proceed To Checkout</Link>
                                {/* <input type='submit' className='button' value="Checkout" /> */}
                            </form>

                        </div>
                    </div>
                </div>


            </section>
        </>

    )
}

export default Cart