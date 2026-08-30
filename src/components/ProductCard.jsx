"use client"

import React from 'react'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { useDispatch } from 'react-redux'

import { addItem } from '@/store/slices/cartSlice'

const ProductCard = ({product}) => {

    const [isAddedToCart, setIsAddedToCart] = useState(false);
    const dispatch = useDispatch();

    console.log(product);

    const handleAddToCart=()=>{
        dispatch(addItem(product));
        setIsAddedToCart(true);

        setTimeout(()=>{
            setIsAddedToCart(false);
        }, 1000)
    };


    return (
        <div className="product-box feature-box" key={product._id}>
            <Image src={product.image} alt={product.name} width={200} height={200} />
            <h2>{ product.name }</h2>
            <p><b>Price:</b> ${ Number(product.net_price) }</p>
            <button className="button add-cart-button" onClick={handleAddToCart}>{isAddedToCart ? "Added" : "Add To Cart"}</button>
        </div>  
    )
}

export default ProductCard