"use client"

import React from 'react'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { useDispatch } from 'react-redux'

import { PRODUCTS } from '@/product'
import ProductCard from '@/components/ProductCard'
import { addItem } from '@/store/slices/cartSlice'

const Products = () => {

    // const [products, setProducts] = useState([]); 
    // const [isAddedToCart, setIsAddedToCart] = useState(false);
    // const dispatch = useDispatch();

    // useEffect(()=>{
    //     setProducts(PRODUCTS);
    // },[]);

    // const handleAddToCart=(item)=>{
    //     dispatch(addItem(item));
    //     setIsAddedToCart(true);

    //     setTimeout(()=>{
    //         setIsAddedToCart(false);
    //     }, 1000)
    // };

    // console.log(products);

    return (
        <>
            <section className="products-banner">
                <div className="products-banner-content">
                    <div className="container text-center">
                        <h4>All Our Products</h4>
                    </div>
                </div>
            </section>
            <section className="product-section body-section">
                <div className="product-content body-section-content">
                    <div className="container">
                        <h2 className="section-title">Our<span className="section-title">Products</span></h2> 
                        <ul className="product-category-list">
                            <li><a href=""></a>All</li>
                            <li><a href=""></a>Fresh Vegetables</li>
                            <li><a href=""></a>Frest Fruits</li>
                            <li><a href=""></a>Diary Products</li>
                            <li><a href=""></a>Meats</li>
                        </ul>
                        <div className="feature-box-container product-box-container">
                            {
                                PRODUCTS.map((item)=>(
                                    <ProductCard key={item.id} product={item} />
                                )
                                    // return (
                                    //     <div className="product-box feature-box" key={index}>
                                    //         <Image src={product.image} alt={product.image} />
                                    //         <h2>{ product.name }</h2>
                                    //         <p><b>Price:</b> ${ product.price.toLocaleString() }</p>
                                    //         <button className="button add-cart-button" onClick={()=>handleAddToCart(product)}>{isAddedToCart ? "Added" : "Add To Cart"}</button>
                                    //     </div>                                        
                                    // )
                                // })
                                )
                            }                            
                            {/* 
                            <div className="product-box feature-box">
                                <img src="./assets/images/product-11.png" />
                                <h2>Chicken</h2>
                                <p>Upto 45% Off</p>
                                <a href="" className="button add-cart-button">Add To Cart</a>
                            </div> */}
                        </div>
                    </div>
                </div>
            </section>
    </>
    )
}

export default Products