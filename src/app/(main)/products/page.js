"use client"

import React from 'react'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { useDispatch } from 'react-redux'
import axios from 'axios'

import { PRODUCTS } from '@/product'
import ProductCard from '@/components/ProductCard'
import { addItem } from '@/store/slices/cartSlice'

const Products = () => {

    const [products, setProducts] = useState([]); 
    const [categories, setCategories] = useState([]);

    const fetchProducts=async()=>{
        try{
  
            const response = await axios.get(`${process.env.NEXT_PUBLIC_APP_URL}/api/inventory`); 
            const products = response.data;

            // console.log(products)

            if(products.length === 0){
                setProducts([])
            }

            setProducts(products);

        }catch(error){
            console.log(error.message);               
        }
    }

    const fetchCategories=async()=>{
        try{

            const response = await axios.get(`${process.env.NEXT_PUBLIC_APP_URL}/api/category`);
            const categories = response.data;

            // console.log(categories)

            if(categories.length === 0){
                setCategories([]);
            }

            setCategories(categories);

        }catch(error){
            console.log(error.message);            
        }
    }

    useEffect(()=>{
        
        const fetchData = async()=>{
            await fetchProducts();
            await fetchCategories();
        }

        fetchData();

    },[]);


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
                        {
                            categories.length > 0 ? (
                            <ul className="product-category-list">
                                <li><a href=""></a>All</li>
                                {
                                    categories.map((category)=>(<li key={category._id}><a href=""></a>{category.name}</li>))
                                }
                            </ul>
                            ) : (
                            <ul className="product-category-list">
                                <li><a href=""></a>All</li>
                                <li><a href=""></a>Fresh Vegetables</li>
                                <li><a href=""></a>Frest Fruits</li>
                                <li><a href=""></a>Diary Products</li>
                                <li><a href=""></a>Meats</li>
                            </ul>
                            )
                        }

                        <div className="feature-items-container product-box-container">
                            {
                                products.length > 0 ? products.map((item)=>( 
                                    <ProductCard key={item._id} product={item} />
                                )) : (
                                        PRODUCTS.map((item)=>(
                                            <ProductCard key={item.id} product={item} />
                                        )                                    
                                    )
                                )
                            }                            
                        </div>
                    </div>
                </div>
            </section>
    </>
    )
}

export default Products