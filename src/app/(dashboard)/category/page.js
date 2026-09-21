"use client"

import React from 'react'

import axios from 'axios'
import Image from 'next/image'
import { toast } from 'react-toastify'
import { useState, useEffect } from 'react'

// import Category from '@/models/Category'


export default function Category() {
    
    const [name, setName] = useState("");
    const [image, setImage] = useState("");
    const [categories, setCategories] = useState([]);

    const [editId, setEditId] = useState(null);
    const [editIdImage, setEditIdImage] = useState(null);
    // const [editIdCategory, setEditIDCategory] = useState("");

    useEffect(()=>{ 
        const getCategory=async()=>{
            try{
                const response = await axios.get(`${process.env.NEXT_PUBLIC_APP_URL}/api/category`);
                const categories = response.data;

                if(categories.length === 0){
                    setCategories([]);
                }

                setCategories(categories);
            }catch(error){
                console.error(error);
                toast.error(error);
            }   
        }

        getCategory();
    }, []);

    const handleSubmit=async(e)=>{
        e.preventDefault();

        if(!name || !image){
            toast.error("Please Enter Your image and name of your category");
            return;
        }

        try{
            const formData = new FormData();

            formData.append('category_image', image);
            formData.append('category_name', name);

            const response = await axios.post(`${process.env.NEXT_PUBLIC_APP_URL}/api/category`, formData);

            console.log(response.data);
            toast.success("Category Added Successfully");

            // Clear Form
            setName("");
            setImage(null);

            // reload after submit
            getCategory();

        }catch(error){
            console.error(error);
            toast.error(error);
        }
    }

    const editCategory=async(id)=>{
        try {
            setEditId(id);
            
            const response = await axios.get(`${process.env.NEXT_PUBLIC_APP_URL}/api/category/${id}`);
            const category = response.data;
            
            setEditIdImage(category.image);
            setName(category.name);
            
            console.log(category);
        }catch(error){
            console.error(error);
            toast.error(error.response?.data?.message || error.message);            
        }

    }

    const deleteCategory=async(id)=>{
        try{
            setEditId(null);

            const response = await axios.delete(`${process.env.NEXT_PUBLIC_APP_URL}/api/category/${id}`);
            const categoryRemoved = response.data;

            console.log(categoryRemoved);

            toast.error("Category Deleted Successfully");

            // getCategory();
            setCategories((categories)=>categories.filter((category)=>category._id !== id));

        }catch(error){
            console.error(error);
            toast.error(error.response?.data?.message || error.message);             
        }
    }

    const handleUpdate=async(e)=>{
        e.preventDefault();

        try{
            const formData = new FormData();

            formData.append('edit_category_id', editId);
            formData.append('edit_category_name', name);

            if(image){
                formData.append('edit_category_image', image);
            }

            const response = await axios.put(`${process.env.NEXT_PUBLIC_APP_URL}/api/category/`, formData);
            
            console.log(response.data)

            toast.success("Category Updated Successfully");
            
            // Reset form
            setEditId(null); 
            setEditIdImage(null);
            setName("");
            setImage(null);

            // Refesh Categories
            getCategory();
        
        }


        catch(error){
            console.error(error);

            toast.error(error.response?.data?.message || error.message);
        }
    }

    const goBack=()=>{
        setEditId(null);
        setImage("");
        setName("");
    }

    return (
        <div className="card">
            <div className="details" id="meal-plan-details">
                <div className="recentCustomers">
                    {/* <div className="cardHeader">
                    </div> */}
                    <div className="cardBody">
                        {
                            !editId ? (
                                <div> 
                                    <form onSubmit={handleSubmit} className="weekly-meal-form" id="addCategory">
                                        <div className="header-field">
                                            <h2>Enter New Product Category</h2>
                                            <br />
                                        </div>
                                        <div className="form-field">
                                            <label>Category Image</label>
                                            <input type="file" accept='image/*' name="category_image" onChange={(e)=>setImage(e.target.files[0])} id="" />
                                        </div>
                                        <div className="form-field">
                                            <label>Category Name</label>
                                            <input type="text" name="category_name" value={name} onChange={(e)=>setName(e.target.value)} placeholder='Enter Name of Your Product Category...' id="" />
                                        </div>
                                        {/* <hr /> */}
                                        <div className="form-field text-right">
                                            <input type="submit" className="btn btn-primary" value="Submit" />
                                        </div>
                                    </form>
                                </div>
                            ) : (
                                <div>
                                    <div className='create-button-div' style={{textAlign: "right"}}>
                                        <button className='btn' onClick={goBack}>Go Back</button>
                                    </div>
                                    <br />
                                    <form onSubmit={handleUpdate} className="weekly-meal-form" id="updateCategory">
                                        <div className="header-field">
                                            <h2>Update Product Category</h2>
                                            <br />
                                            <input type="hidden" name="edit_category_id" value={editId}/>
                                            <div className="form-field">
                                                {editIdImage && typeof editIdImage === "string" && (
                                                    <Image
                                                        src={editIdImage}
                                                        width={100}
                                                        height={100}
                                                        alt={name || "Category"}
                                                    />
                                                )}
                                                <label>Category Image</label>
                                                <input type="file" accept='image/*' name="edit_category_image" onChange={(e)=>setImage(e.target.files[0] || null)} id="" />
                                            </div>
                                            <div className="form-field">
                                                <label>Category Name</label>
                                                <input type="text" name="edit_category_name" value={name} onChange={(e)=>setName(e.target.value)} placeholder='Enter Name of Your Product Category...' id="" />
                                            </div> 
                                            <div className="form-field text-right">
                                                <input type="submit" className="btn btn-primary" value="Update" />
                                            </div>                                                                               
                                        </div>                                    
                                    </form>
                                </div>
                            )
                        }

                    </div>
                </div>
                <div className="recentOrders">
                    <div className="cardHeader">
                        <h2>List of Product Categories</h2>
                        <a href="#" className="btn">View All</a>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                categories.length > 0 ? categories.map((category, index)=>{
                                    return (
                                        <tr key={index}>
                                            <td>
                                                <Image src={category.image} width={100} height={100} alt={category.name} />
                                            </td>
                                            <td>{ category.name }</td>
                                            <td>
                                                <button className='updateButton' onClick={ ()=>editCategory(category._id) }>Edit</button>
                                                <button className='deleteButton' onClick={ ()=>deleteCategory(category._id) }>Delete</button>
                                            </td>
                                        </tr>                                        
                                    )
                                }) : (
                                    <tr>
                                        <td colSpan={3}>No Category Found</td>
                                    </tr>  
                                )
                            }

                        </tbody>
                    </table>
                </div>
            </div>
        </div>   
    )
}
