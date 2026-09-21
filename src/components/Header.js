"use client"

import React from 'react'
import Link from "next/link"
import { useDispatch, useSelector } from 'react-redux'

import { toggleCart } from '@/store/slices/cartSlice'
import { useSession, signOut } from 'next-auth/react'


const Header = () => {

    const { cartItems } = useSelector((state)=>state.cart);
    const dispatch = useDispatch();

    const {data: session, status:sessionStatus} = useSession();

    console.log(session);
    console.log(status);

    const handleOpenCart = (open) => {
        dispatch(toggleCart(open));
    }

    let cartQuantity = cartItems.length;

    return (
        <>
            <header>
                <div className="container">
                    <div className="header-content">
                        <div className="logo">
                            <a href="#" className="logo">
                                <i className="fas fa-shopping-basket"></i>Groco
                            </a>
                        </div>
                        <div className="main-navbar">
                            <nav>
                                <ul>
                                    <li>
                                        <Link href="/">Home</Link>
                                    </li>
                                    <li>
                                        <Link href="/products">Products</Link>
                                    </li>
                                    <li>
                                        <Link href="/about">About Us</Link>
                                    </li>
                                    {/* <li><a href="#">Products</a></li>
                                    <li><a href="#">Categories</a></li>
                                    <li><a href="#">Review</a></li> */}
                                    <li>
                                        <Link href="/blog">Blogs</Link>
                                    </li>
                                    <li>
                                        <Link href="/contact">Contact Us</Link>
                                    </li>
                                </ul>
                            </nav>
                        </div>
                        <div className="icons">
                            <div className="fas fa-bars" id="menu-btn"></div>
                            <div className="fas fa-search" id="search-btn"></div>
                            <div className="fas fa-shopping-cart" id="cart-btn" onClick={()=>handleOpenCart(true)}>
                                <span className="badge">{ cartQuantity }</span>
                            </div>
                            {
                                sessionStatus === "authenticated" ? (
                                    <button onClick={signOut} className="fas fa-user" id="login-btn">
                                        <b className='px-1'>Logout</b>
                                    </button>
                                ) : (
                                    <Link href="/login" className="fas fa-user" id="login-btn">
                                        <b className='px-1'>Login</b>
                                    </Link>
                                )
                            }                            

                        </div>
                    </div>
                </div>
                <form className="search-form">
                    <input type="text" name="" placeholder="Search Here..." id="" />
                    <label className="fas fa-search" htmlFor=""></label>
                </form>

                {/* <form action="#" className="cart-form">
                    <div className="cart-box">
                        <div className="cart-item">
                            <img src="./assets/images/cart-img-1.png" alt="" />
                            <div className="item-desc">
                                <h3>Watermelon</h3>
                                <span>$4.99/-</span>
                                <span>Qty: 1</span>
                            </div>
                            <i className="fas fa-trash"></i>
                        </div>
                    </div>
                </form>

                <form action="#" className="login-form">
                    <div className="login-content">
                        <h3>Login Now</h3>
                        <input type="text" name="" id="" placeholder="your email" />
                        <input type="password" name="" id="" placeholder="your password" />
                        <p>Forget Your Password <a href="">Click Here</a></p>
                        <p>Don't Have An Account <a href="">Create Now</a> </p>
                        <a href="#" className="button login-button">Login Button</a>
                    </div>
                </form> */}
            </header>
        </>
    );
};

export default Header