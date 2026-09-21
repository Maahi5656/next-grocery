"use client"

import React from 'react'
import './style.css'

import { useState, useEffect } from 'react'
import axios from 'axios'
import Image from 'next/image'
import { toast } from 'react-toastify'


export default function Inventory() {

    let discountTypes = [
        {
            discount_type: "amount",
            discount_symbol: "$"
        },
        {
            discount_type: "percentage",
            discount_symbol: "%"
        }
    ]

    const productUnits = [
        { name: "Piece", abbreviation: "pc" },
        { name: "Kilogram", abbreviation: "kg" },
        { name: "Gram", abbreviation: "g" },
        { name: "Milligram", abbreviation: "mg" },
        { name: "Liter", abbreviation: "L" },
        { name: "Milliliter", abbreviation: "mL" },
        { name: "Dozen", abbreviation: "doz" },
        { name: "Half Dozen", abbreviation: "½ doz" },
        { name: "Pack", abbreviation: "pack" },
        { name: "Packet", abbreviation: "pkt" },
        { name: "Box", abbreviation: "box" },
        { name: "Bottle", abbreviation: "btl" },
        { name: "Can", abbreviation: "can" },
        { name: "Jar", abbreviation: "jar" },
        { name: "Bag", abbreviation: "bag" },
        { name: "Carton", abbreviation: "ctn" },
        { name: "Pouch", abbreviation: "pouch" },
        { name: "Sachet", abbreviation: "sachet" },
        { name: "Bundle", abbreviation: "bndl" },
        { name: "Bunch", abbreviation: "bunch" },
        { name: "Roll", abbreviation: "roll" },
        { name: "Tray", abbreviation: "tray" },
        { name: "Tin", abbreviation: "tin" },
        { name: "Tub", abbreviation: "tub" },
        { name: "Loaf", abbreviation: "loaf" },
        { name: "Slice", abbreviation: "slice" },
        { name: "Cup", abbreviation: "cup" },
        { name: "Tablespoon", abbreviation: "tbsp" },
        { name: "Teaspoon", abbreviation: "tsp" }
    ];

    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [units, setUnits] = useState(productUnits);

    const [image, setImage] = useState(null);
    const [name, setName] = useState("");
    const [price, setPrice] = useState(0);
    const [discountType, setDiscountType] = useState("amount");
    const [discountValue, setDiscountValue] = useState(0);
    const [category, setCategory]=useState("");
    const [stockQuantity, setStockQuantity] = useState(0);
    const [description, setDescription] = useState("");
    const [unit, setUnit] = useState("");

    //Edit
    const [editId, setEditId] = useState(null);
    const [editIdImage, setEditIdImage] = useState(null);
    

    useEffect(()=>{
        const getCategories=async() => {
            try{
                const response = await axios.get(`${process.env.NEXT_PUBLIC_APP_URL}/api/category`);
                const categories = response.data;
                setCategories(categories);
            }catch(error){
                console.log(error.message);
            }
        }

        const getProducts=async()=>{
            try{
                const response = await axios.get(`${process.env.NEXT_PUBLIC_APP_URL}/api/inventory`);
                const products = response.data;

                if(products.length === 0){
                    setProducts([]);
                }

                setProducts(products);
            }catch(error){
                console.log(error.message);
                toast.error(error.message);
            }
        }


    
        
        getCategories();
        getProducts();
        
    }, []);

    // setUnits(productUnits);

    const handleSubmit=async(e)=>{
        e.preventDefault();

        if(!image || !name || !price || !discountType || !discountValue || !category || !stockQuantity || !unit){
            toast.error("Input Fields Still Missing. Please Enter Your Missing Input Fields");
            return;
        }
        
        // Find selected unit object
        const selectedUnit = units.find((item)=>item.name === unit);

        if (!selectedUnit) {
            toast.error("Please select a valid unit");
            return;
        }

        console.log("Selected Unit:", selectedUnit);

        try{
            let netPrice=0;
            const formData = new FormData();

            formData.append('product_image', image);
            formData.append('product_name', name);
            formData.append('product_price', price);
            formData.append('product_discount', discountValue);
            formData.append('discount_type', discountType);
            formData.append('product_quantity', stockQuantity);
            formData.append('product_category', category); 
            formData.append('unit_name', selectedUnit.name);
            formData.append('unit_abbreviation', selectedUnit.abbreviation);
            formData.append('product_desciption', description);


            if(Number(formData.get('product_price')) <= 0){
                toast.error("Product Price Cannot Be Less Than Or Equal To Zero");
                return;
            }

            if(Number(formData.get('product_discount')) < 0){
                toast.error("Discount Cannot Be Less Than Zero");
                return;
            }            

            if(Number(formData.get('product_discount')) === 0){
                netPrice = Number(formData.get('product_price'));
            }else{
                if(formData.get('discount_type') === "amount"){
                    if(Number(formData.get('product_discount')) > Number(formData.get('product_price'))){
                        toast.error("Discount Amount Greater Than Original Price");
                        return;                        
                    }

                    netPrice = Number(formData.get('product_price')) - Number(formData.get('product_discount'));

                }else if(formData.get('discount_type') === "percentage"){

                    netPrice = Number(formData.get('product_price')) - (Number(formData.get('product_price'))*(Number(formData.get('product_discount'))*0.01))
                    
                    if(netPrice < 0){
                        toast.error("Discount Amount Greater Than Original Price");
                        return;
                    }
                }
            }

            formData.append('product_net_price', netPrice);

            console.log(formData);
            
            const response = await axios.post(`${process.env.NEXT_PUBLIC_APP_URL}/api/inventory`, formData);

            console.log(response.data);

            toast.success("New Product Added Successfully!");
            
            // console.log(response.data);

            setImage(null);
            setName("");
            setPrice(0);
            setDiscountType("amount");
            setDiscountValue(0);
            setCategory("");
            setStockQuantity(0);
            setDescription("");
            setUnit("");

            getProducts();


        }catch(error){
            console.log(error.message);
            toast.error(error.message);            
        }
    }

    const editProduct=async(id)=>{
        try{
            setEditId(id);

            const response = await axios.get(`${process.env.NEXT_PUBLIC_APP_URL}/api/inventory/${id}`);
            const product = response.data;

            console.log(product);

            // setImage(null);
            setEditIdImage(product.image);
            setName(product.name);
            setPrice(product.original_price);
            setDiscountType("amount");
            setDiscountValue(product.discount_price);
            setCategory(product.category);
            setStockQuantity(product.quantityInStock);   
            setDescription(product.description);    
            
            // Find selected unit object
            const selectedUnit = productUnits.find((item)=>item.name === product.units.name);

            if (!selectedUnit) {
                toast.error("Please select a valid unit");
                return;
            }

            setUnit(selectedUnit.name);

        }catch(error){
            console.error(error);
            toast.error(error.response?.data?.message || error.message);  
        }
    }

    const deleteProduct=async(id)=>{
        try{
            setEditId(null);

            const response = await axios.delete(`${process.env.NEXT_PUBLIC_APP_URL}/api/inventory/${id}`); 
            const deletedProduct = response.data;

            console.log(deletedProduct);
            
            if(deleteProduct){
                toast.success("Product Deleted Successfully");
            }

            // toast.success("Product Deleted Successfully");

            setProducts((products)=>products.filter((product)=>product._id !== id))

        }catch(error){
            console.error(error);
            toast.error(error.response?.data?.message || error.message);  
        }
    }

    const handleUpdate=async(e)=>{
        e.preventDefault();

        // if(!name || !price || !category || !unit){
        //     toast.error("Input Fields Still Missing. Please Enter Your Missing Input Fields");
        //     return;
        // }        
        let netPrice=0;

        // Find selected unit object
        const selectedUnit = units.find((item)=>item.name === unit);

        if (!selectedUnit) {
            toast.error("Please select a valid unit");
            return;
        }

        console.log("Selected Unit:", selectedUnit);

        try{
            const formData = new FormData();
        
            formData.append('edit_product_id', editId);

            if(image){
               formData.append('edit_product_image', image); 
            }

            formData.append('edit_product_name', name);
            formData.append('edit_product_price', price);
            formData.append('edit_product_discount', discountValue);
            formData.append('edit_discount_type', discountType);
            formData.append('edit_product_quantity', stockQuantity);
            formData.append('edit_product_category', category);
            formData.append('edit_unit_name', selectedUnit.name);
            formData.append('edit_unit_abbreviation', selectedUnit.abbreviation);
            formData.append('edit_product_desciption', description);


            if(Number(formData.get('edit_product_price')) <= 0){
                toast.error("Product Price Cannot Be Less Than Or Equal To Zero");
                return;
            }

            if(Number(formData.get('edit_product_discount')) < 0){
                toast.error("Discount Cannot Be Less Than Zero");
                return;
            }            

            if(Number(formData.get('edit_product_discount')) === 0){
                netPrice = Number(formData.get('edit_product_price'));
            }else{
                if(formData.get('edit_discount_type') === "amount"){
                    if(Number(formData.get('edit_product_discount')) > Number(formData.get('edit_product_price'))){
                        toast.error("Discount Amount Greater Than Original Price");
                        return;                        
                    }

                    netPrice = Number(formData.get('edit_product_price')) - Number(formData.get('edit_product_discount'));

                }else if(formData.get('edit_discount_type') === "percentage"){

                    netPrice = Number(formData.get('edit_product_price')) - (Number(formData.get('edit_product_price'))*(Number(formData.get('edit_product_discount'))*0.01))
                    
                    if(netPrice < 0){
                        toast.error("Discount Amount Greater Than Original Price");
                        return;
                    }
                }
            }

            formData.append('edit_product_net_price', netPrice);
            console.log(formData);
            
            const response = await axios.put(`${process.env.NEXT_PUBLIC_APP_URL}/api/inventory`, formData);

            console.log(response.data);

            toast.success("Product Updated Successfully!");

            // Reset Form
            setImage(null);
            setName("");
            setPrice(0);
            setDiscountType("amount");
            setDiscountValue(0);
            setCategory("");
            setStockQuantity(0);
            setDescription("");
            setUnit("");

            setEditId(null);
            setEditIdImage(null);

            getProducts();

        }catch(error){
            console.error(error);
            toast.error(error.response?.data?.message || error.message);             
        }

    }

    const goBack=()=>{
        setEditId(null);
        setName("");
        setPrice(0);
        setDiscountType("amount");
        setDiscountValue(0);
        setCategory("");
        setStockQuantity(0);   
        setDescription("");      
        setUnit("");
    }


    return (
        <>
            <div className="card">
                <div className="details" id="meal-plan-details">
                    <div className="recentCustomers">
                        {/* <div className="cardHeader">
                        </div> */}
                        <div className="cardBody">
                            {
                                 !editId ? (
                                    <>
                                        <form onSubmit={handleSubmit} className="weekly-meal-form">
                                            <div className="header-field">
                                                <h2>Enter New Product</h2>
                                                <br />
                                            </div>
                                            <div className="form-field">
                                                <label>Image</label>
                                                <input type="file" name="product_image" id="" onChange={(e)=>setImage(e.target.files[0])} />
                                            </div>
                                            <div className="form-field">
                                                <label>Name</label>
                                                <input type="text" name="product_name" value={name} onChange={(e)=>setName(e.target.value)} placeholder='Enter Name of Your Product...' id="" />
                                            </div>
                                            <div className="form-field">
                                                <label>Price</label>
                                                <input type="text" name="product_price" value={price} onChange={(e)=>setPrice(e.target.value)} placeholder='Enter Price of Your Product...' id="" />
                                            </div>
                                            <div className="form-field">
                                                <label>Discount</label>
                                                <div className="discountInputField">
                                                    <input type="number" name="product_discount" value={discountValue} onChange={(e)=>setDiscountValue(e.target.value)}  placeholder='Enter Discount of Your Product...' id="" />
                                                    <select name="discount_type" id="" value={discountType} onChange={(e)=>setDiscountType(e.target.value)}>
                                                        {
                                                            discountTypes.map((type, index)=> <option key={index} value={type.discount_type}>{type.discount_symbol}</option>)
                                                        }
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="form-field">
                                                <input type="hidden" name="product_net_price" />
                                            </div>
                                            <div className="form-field">
                                                <label>Category</label>
                                                <select name="product_category" id="dietary-preferences" value={category} onChange={(e)=>setCategory(e.target.value)}>
                                                    <option value="" hidden>--Select Category--</option>
                                                    {
                                                       categories.length > 0 ? categories.map((category,index)=> <option key={index} value={category.name}>{ category.name }</option>) : <option value={null}>--No Available Categories--</option>
                                                    }
                                                </select>
                                            </div>
                                            <div className="form-field">
                                                <label>Unit</label>
                                                <select name="product_unit" id="product_unit" value={unit} onChange={(e)=>setUnit(e.target.value)}>
                                                    <option value="" hidden>--Select Unit--</option>
                                                    {
                                                       units.length > 0 ? units.map((unit,index)=> <option key={index} value={unit.name}>{ unit.name } -- { unit.abbreviation }</option>) : <option value={null}>--No Available Categories--</option>
                                                    }
                                                </select>
                                            </div>
                                            <div className="form-field">
                                                <label>Quantity In Stock</label>
                                                <input type="number" value={stockQuantity} name="product_quantity" onChange={(e)=>setStockQuantity(e.target.value)} placeholder='Enter the Amount of Your Product Available in Stock...' id="" />
                                            </div>        
                                            <div className='form-field'>
                                                <label>Description</label>
                                                <textarea name="product_desciption" id="product_description" placeholder='Enter Small Description Of Your Product...' value={description} rows={6} cols={25} onChange={(e)=>setDescription(e.target.value)}></textarea>
                                            </div>                    
                                            <div className="form-field text-right">
                                                <input type="submit" className="btn btn-primary" value="Submit" />
                                            </div>
                                        </form>                                    
                                    </>
                                ) : (
                                    <>
                                        <div className='create-button-div' style={{textAlign: "right"}}>
                                            <button className='btn' onClick={goBack}>Go Back</button>
                                        </div>
                                        <br />
                                        <form onSubmit={handleUpdate} className="weekly-meal-form" id="updateProduct">
                                            <div className="header-field">
                                                <h2>Update Product</h2>
                                                <br />
                                                <input type="hidden" name="edit_product_id" value={editId}/>
                                                <div className="form-field">
                                                    {editIdImage && typeof editIdImage === "string" && (
                                                        <Image
                                                            src={editIdImage}
                                                            width={100}
                                                            height={100}
                                                            alt={name || "Product"}
                                                            loading="eager"
                                                        />
                                                    )}
                                                    <label>Product Image</label>
                                                    <input type="file" accept='image/*' name="edit_product_image" onChange={(e)=>setImage(e.target.files[0] || null)} id="" />
                                                </div>
                                                <div className='form-field'>
                                                    <label>Product Name</label>
                                                    <input type="text" name="edit_product_name" value={name} onChange={(e)=>setName(e.target.value)} placeholder='Enter Name of Your Product...' id="" />
                                                </div>
                                                <div className='form-field'>
                                                    <label>Price</label>
                                                    <input type="text" name="edit_product_price" value={price} onChange={(e)=>setPrice(e.target.value)} placeholder='Enter Price of Your Product...' id="" />
                                                </div>
                                                <div className='form-field'>
                                                    <label>Discount</label>
                                                    <div className="discountInputField">
                                                        <input type="number" name="edit_product_discount" value={discountValue} onChange={(e)=>setDiscountValue(e.target.value)}  placeholder='Enter Discount of Your Product...' id="" />
                                                        <select name="edit_discount_type" id="" value={discountType} onChange={(e)=>setDiscountType(e.target.value)}>
                                                            {
                                                                discountTypes.map((type, index)=> <option key={index} value={type.discount_type}>{type.discount_symbol}</option>)
                                                            }
                                                        </select>
                                                    </div>                                                    
                                                </div>
                                                <div className="form-field">
                                                    <input type="hidden" name="edit_product_net_price" />
                                                </div>
                                                <div className="form-field">
                                                    <label>Category</label>
                                                    <select name="edit_product_category" id="dietary-preferences" value={category} onChange={(e)=>setCategory(e.target.value)}>
                                                        <option value="" hidden>--Select Category--</option>
                                                        {
                                                           categories.length > 0 ? categories.map((category,index)=> <option key={index} value={category.name}>{ category.name }</option>) : <option value={null}>--No Available Categories--</option>
                                                        }
                                                    </select>
                                                </div> 
                                                <div className="form-field">
                                                    <label>Unit</label>
                                                    <select name="edit_product_unit" id="product_unit" value={unit} onChange={(e)=>setUnit(e.target.value)}>
                                                        <option value="" hidden>--Select Unit--</option>
                                                        {
                                                           units.length > 0 ? units.map((unit,index)=> <option key={index} value={unit.name}>{ unit.name } -- { unit.abbreviation }</option>) : <option value={null}>--No Available Categories--</option>
                                                        }
                                                    </select>
                                                </div>
                                                <div className="form-field">
                                                    <label>Quantity In Stock</label>
                                                    <input type="number" value={stockQuantity} name="edit_product_quantity" onChange={(e)=>setStockQuantity(e.target.value)} placeholder='Enter the Amount of Your Product Available in Stock...' id="" />
                                                </div>        
                                                <div className='form-field'>
                                                    <label>Description</label>
                                                    <textarea name="edit_product_desciption" id="edit_product_description" placeholder='Enter Small Description Of Your Product...' value={description} rows={6} cols={25} onChange={(e)=>setDescription(e.target.value)}></textarea>
                                                </div>    
                                                <div className="form-field text-right">
                                                    <input type="submit" className="btn btn-primary" value="Update" />
                                                </div>                                               
                                            </div>
                                        </form>
                                    </>
                                )
                            }

                        </div>
                    </div>
                    <div className="recentOrders">
                        <div className="cardHeader">
                            <h2>List of Products</h2>
                            <a href="#" className="btn">View All</a>
                        </div>
                        <div className="table-container" tabIndex="0">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Image</th>
                                        <th>Name</th>
                                        <th>Category</th>
                                        <th>Original Price</th>
                                        <th>Discount</th>
                                        <th>Net Price</th>
                                        <th>Quantity in Stock</th>
                                        {/* <th>Status</th> */}
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        products.length > 0 ? products.map((product, index)=>{
                                            return (
                                                <tr key={index}>
                                                    <td>
                                                        <Image 
                                                            src={product.image} 
                                                            width={100} 
                                                            height={100} 
                                                            alt={product.name} 
                                                            loading="lazy"
                                                        />
                                                    </td>
                                                    <td>{ product.name }</td>
                                                    <td>{ product.category }</td>
                                                    <td>{ product.original_price }</td>
                                                    <td>{ product.discount_price }</td>
                                                    <td>{ product.net_price }</td>
                                                    <td>{ product.quantityInStock }</td>
                                                    <td>
                                                        <button className='updateButton' onClick={ ()=>editProduct(product._id) }>Edit</button>
                                                        <button className='deleteButton' onClick={ ()=>deleteProduct(product._id) }>Delete</button>                                                    
                                                    </td>
                                                </tr>
                                            ) 
                                        }) : (
                                            <tr>
                                                <td  colSpan={8}>No Products Found</td>
                                            </tr>
                                        )
                                    }
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>        
        </>

    )
}
