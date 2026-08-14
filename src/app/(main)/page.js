
"use client"

import Image from "next/image";
import Link from "next/link";
import Slider from "react-slick";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from 'react-redux'

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { toggleCart, addItem, removeItem, incrementItem, decrementItem } from '@/store/slices/cartSlice'

import { PRODUCTS } from '@/product'


export default function Home() {

    let settings = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 4,
        // slidesToScroll: 1,
    }

    const [isAddedToCart, setIsAddedToCart] = useState(false);
    const {isCartOpen, cartItems} = useSelector(state=>state.cart);
    const dispatch = useDispatch();

    const handleCartOpen=(open)=>{
        dispatch(toggleCart(open));
    }

    const handleAddToCart=(item)=>{
        dispatch(addItem(item));
        setIsAddedToCart(true);

        setTimeout(()=>{
            setIsAddedToCart(false);
        }, 1000)
    }

    // products
    const [products, setProducts] = useState([]); 

    // lets create async method
    useEffect(()=>{
        setProducts(PRODUCTS);
    }, []);

    console.log(products);

    return (
    <>
      <main>
        <section className="banner-section">
            <div className="banner-section-content">
                <div className="container">
                    <h2>Fresh And <span>Organic</span> Products For Your</h2>
                    <p>Lorem Ipsum Dolor Sit Amet Consectetur Adipisicing Elit. Aliquam Libero Nostrum Veniam Facere Tempore Nisi.</p>
                    <a href="#" className="button shop-now-button">Shop Now</a>
                </div>
            </div>
        </section>
        <section className="feature-section body-section">
            <div className="feature-section-content body-section-content">
                <div className="container">
                    <h2 className="section-title">Our<span className="section-title">Features</span></h2>
                    <div className="feature-box-container">
                        <div className="feature-box">
                            <Image src="/images/feature-img-1.png" alt="Fresh Organic Product" width={200} height={200} />
                            <h2>Fresh And Organic</h2>
                            <p>Lorem, Ipsum Dolor Sit Amet Consectetur Adipisicing Elit. Deserunt, Earum!</p>
                            <a href="" className="button read-more-button">Read More</a>
                        </div>
                        <div className="feature-box">
                            <Image src="/images/feature-img-2.png" alt="Free Delivery" width={200} height={200} />
                            <h2>Free Delivery</h2>
                            <p>Lorem, Ipsum Dolor Sit Amet Consectetur Adipisicing Elit. Deserunt, Earum!</p>
                            <a href="" className="button read-more-button">Read More</a>
                        </div>
                        <div className="feature-box">
                            <Image src="/images/feature-img-3.png" alt="Easy Payment" width={200} height={200} />
                            <h2>Easy Payments</h2>
                            <p>Lorem, Ipsum Dolor Sit Amet Consectetur Adipisicing Elit. Deserunt, Earum!</p>
                            <a href="" className="button read-more-button">Read More</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <section className="product-category-section body-section">
            <div className="product-category-content body-section-content">
                <div className="container">
                    <h2 className="section-title">Product<span className="section-title">Categories</span></h2>
                    <div className="feature-box-container">
                        <div className="product-box feature-box">
                            <Image src="/images/vegetable.png" alt="Vegetables" width={200} height={200} />
                            <h2>Vegetables</h2>
                            <p>Upto 45% Off</p>
                            <a href="" className="button shop-now-button">Shop Now</a>
                        </div>
                        <div className="product-box feature-box">
                            <Image src="/images/fruits.png" alt="Fresh Fruits" width={200} height={200} />
                            <h2>Fresh Fruits</h2>
                            <p>Upto 45% Off</p>
                            <a href="" className="button shop-now-button">Show Now</a>
                        </div>
                        <div className="product-box feature-box">
                            <Image src="/images/dairy.png" alt="Dairy Products" width={200} height={200} />
                            <h2>Dairy Products</h2>
                            <p>Upto 45% Off</p>
                            <a href="" className="button shop-now-button">Shop Now</a>
                        </div>
                        <div className="product-box feature-box">
                            <Image src="/images/meat.png" alt="Free Meat" width={200} height={200} />
                            <h2>Frest Meat</h2>
                            <p>Upto 45% Off</p>
                            <a href="" className="button shop-now-button">Shop Now</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <section className="product-section body-section">
            <div className="product-content body-section-content">
                <div className="container">
                    <h2 className="section-title">Our<span className="section-title">Products</span></h2>
                    <div className="product-box-container">
                        <Slider {...settings}>
                        {
                            products.map((product, index)=>{
                                return (
                                    <div style={{ margin: "0 15px", background: "#eee", padding: "20px" }}>
                                        <div className="product-box" key={index}>
                                            <Image src={product.image} alt={product.image} width={200} height={200} />
                                            <h2>{ product.name }</h2>
                                            <p>Price ${ product.price.toLocaleString() }</p>
                                            {/* <button className="button read-more-button" onClick={handleAddToCart}>{isAddedToCart ? "Added" : "Add To Cart"}</button> */}
                                        </div> 
                                    </div>
                                )
                               
                            })
                        }
                        </Slider>
                        <br /><br />
                        <Link href="/products" className="button shop-now-button">View All Products</Link>
                        {/* 
                        <div className="product-box feature-box">
                            <img src="./assets/images/product-1.png" />
                            <h2>Oranges</h2>
                            <p>Upto 45% Off</p>
                            <a href="" className="button add-cart-button">Add To Cart</a>
                        </div>
                        <div className="product-box feature-box">
                            <img src="./assets/images/product-2.png" />
                            <h2>Onions</h2>
                            <p>Upto 45% Off</p>
                            <a href="" className="button add-cart-button">Add To Cart</a>
                        </div>
                         */}
                    </div>
                </div>
            </div>
        </section>
        <section className="blog-section body-section">
            <div className="blog-content body-section-content">
                <div className="container">
                    <h2 className="section-title">Our<span className="section-title">Blogs</span></h2>
                    <div className="feature-box-container">
                        <div className="blog-box">
                            <div className="blog-img">
                                <img src="./assets/images/blog-1.jpg" alt="" />
                            </div>
                            <div className="blog-info">
                                <div className="blog-header">
                                    <div className="user">
                                        <p><i className="fas fa-users"></i>By User</p>
                                    </div>
                                    <div className="date">
                                        <p><i className="fas fa-calendar"></i>1st May, 2021</p>
                                    </div>
                                </div>
                                <div className="blog-content">
                                    <h2>Fresh And Organic Vegitables And Fruits</h2>
                                    <p>Lorem Ipsum Dolor Sit Amet Consectetur Adipisicing Elit. Veniam, Expedita.</p>
                                    <a href="" className="button read-more-button">Read More</a>
                                </div>
                            </div>
                        </div>
                        <div className="blog-box">
                            <div className="blog-img">
                                <img src="./assets/images/blog-2.jpg" alt="" />
                            </div>
                            <div className="blog-info">
                                <div className="blog-header">
                                    <div className="user">
                                        <p><i className="fas fa-users"></i>By User</p>
                                    </div>
                                    <div className="date">
                                        <p><i className="fas fa-calendar"></i>1st May, 2021</p>
                                    </div>
                                </div>
                                <div className="blog-content">
                                    <h2>Fresh And Organic Vegitables And Fruits</h2>
                                    <p>Lorem Ipsum Dolor Sit Amet Consectetur Adipisicing Elit. Veniam, Expedita.</p>
                                    <a href="" className="button read-more-button">Read More</a>
                                </div>
                            </div>
                        </div>
                        <div className="blog-box">
                            <div className="blog-img">
                                <img src="./assets/images/blog-3.jpg" alt="" />
                            </div>
                            <div className="blog-info">
                                <div className="blog-header">
                                    <div className="user">
                                        <p><i className="fas fa-users"></i>By User</p>
                                    </div>
                                    <div className="date">
                                        <p><i className="fas fa-calendar"></i>1st May, 2021</p>
                                    </div>
                                </div>
                                <div className="blog-content">
                                    <h2>Fresh And Organic Vegitables And Fruits</h2>
                                    <p>Lorem Ipsum Dolor Sit Amet Consectetur Adipisicing Elit. Veniam, Expedita.</p>
                                    <a href="" className="button read-more-button">Read More</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
      </main>
    </>
    );
}
