"use client"

import React from 'react'

import Image from 'next/image'
import Link from 'next/link'
import { useDispatch, useSelector } from 'react-redux'

import { toggleCart, addItem, removeItem, incrementItem, decrementItem } from '@/store/slices/cartSlice'

import './style.css'

const Billing = () => {

    const { isCartOpen, cartItems } = useSelector(state=>state.cart);
    const dispatch = useDispatch();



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
                        <h4>Billing Information</h4>
                    </div>
                </div>
            </section>
            <section className="billing-section">
                <div className='container'>
                    <div className="billing-items">
                        <div className="billing-address">
                            <div className='billingForm'>
                                <table>
                                    <tbody>
                                    <tr>
                                        <td colSpan={3}>
                                            <label htmlFor="customer_fullname">Full Name</label>
                                            <input type="text" name="customer_fullname" placeholder='Full Name' id="customer_fullname" required/>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td colSpan={3}>
                                            <label htmlFor="customer_address">Address</label>
                                            <input type="text" name="customer_address" placeholder="Enter Your Delivery Address" id="customer_address" required/>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <label htmlFor="customer_country">Country</label>
                                            <select name="customer_country" id="customer_country" defaultValue="Bangladesh">
                                                <option value="Bangladesh">Bangladesh</option>
                                            </select>
                                        </td>
                                        <td>
                                            <label htmlFor="customer_city">City</label>
                                            <input type="text" id="customer_city" placeholder='Enter Your City' name="customer_city" required/>
                                        </td>
                                        <td>
                                            <label htmlFor="customer_zipcode">Zip Code</label>
                                            <input type="text" id="customer_zipcode" placeholder='Enter Your Zip Code' name="customer_zipcode" required/>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <label htmlFor="customer_zipcode">Mobile Number</label>
                                            <input type="text" id="customer_contact" placeholder='Enter Your Mobile Number' name="customer_contact" required/>                                    
                                        </td>
                                    </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <div className="billing-info">
                            <div className="billing-info-content">
                                <form className='checkoutForm' onSubmit={submitCart}>
                                    <h2><u>Order Summary</u></h2>
                                    <table>
                                        <tbody>
                                        <tr>
                                            <td>
                                                <b><u>Items</u></b>
                                                <ul>
                                                    {
                                                        cartItems.map((cartItem, index)=>(<li key={index}>{ cartItem.name } * ({cartItem.quantity})</li>))
                                                    }
                                                </ul>
                                            </td>
                                            <td>
                                                <b><u>Total Price</u></b>
                                            <ul>
                                                {
                                                    cartItems.map((cartItem, index)=>(<li key={index}>{ Number(cartItem.net_price*cartItem.quantity).toFixed(2) } </li>))
                                                }
                                            </ul>        
                                            </td>
                                        </tr>    
                                        <tr>
                                            <td>
                                                <small>Subtotal ({cartItems.length} items)</small>
                                            </td>
                                            <td>
                                                <small><b>$  { cartTotal.toFixed(2) }</b></small>
                                                <input type="hidden" name="cart_total" value={ cartTotal.toFixed(2) } />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <small>Delivery Cost</small>
                                            </td>
                                            <td>
                                                <small>$ { deliveryCost.toFixed(2) }</small>
                                                <input type="hidden" name="delivery_cost" value={deliveryCost} />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <small>Estimated Tax</small>
                                            </td>
                                            <td>
                                                <small>$ { taxAmount.toFixed(2) }</small>
                                                <input type="hidden" name="tax_amount" value={taxAmount} />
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
                                                    <b>$ { (cartTotal+deliveryCost+taxAmount).toFixed(2) }</b>
                                                </td>
                                            </tr>
                                        </tfoot>
                                    </table>
                                    <input type='submit' className='button' value="Make Payment" /> 
                                    <Link href='/cart' className='link-button'>Go To Cart</Link>
                                </form>                       
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Billing