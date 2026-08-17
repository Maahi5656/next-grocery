import React from 'react'
import './style.css'

export default function Inventory() {
    return (
        <>
            <div className="card">
                <div className="details" id="meal-plan-details">
                    <div className="recentCustomers">
                        <div className="cardHeader">
                        </div>
                        <div className="cardBody">
                            <form action="#" className="weekly-meal-form">
                                <div className="header-field">
                                    <h2>Enter New Product</h2>
                                    <br />
                                </div>
                                <div className="form-field">
                                    <label>Image</label>
                                    <input type="file" name="" id="" />
                                </div>
                                <div className="form-field">
                                    <label>Name</label>
                                    <input type="text" name="" placeholder='Enter Name of Your Product...' id="" />
                                </div>
                                <div className="form-field">
                                    <label>Price</label>
                                    <input type="text" name="" placeholder='Enter Price of Your Product...' id="" />
                                </div>
                                <div className="form-field">
                                    <label>Discount</label>
                                    <div className="discountInputField">
                                        <input type="text" name="" placeholder='Enter Discount of Your Product...' id="" />
                                        <select name="discountAmount" id="">
                                            <option value="amount">$</option>
                                            <option value="discount">%</option>
                                        </select>
                                    </div>

                                    {/* <div style={{width:"60%"}}>
                                        <div style={{marginTop: "2.5px", display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                                            <div>
                                                <label style={{display: "inline-block", width:"fit-content", padding:"0 5px 0 0", margin: 0}} htmlFor="">Amount</label>
                                                <input type="radio" name="" id=""  style={{display: "inline-block", width:"fit-content", padding:"0 5px", margin: 0}} />  
                                            </div>
                                            <div>
                                                <label style={{display: "inline-block", width:"fit-content", padding:"0 5px 0 0", margin: 0}} htmlFor="">Percentage</label>
                                                <input type="radio" name="" id=""  style={{display: "inline-block", width:"fit-content", padding:"0 5px 0 0", margin: 0}} />
                                            </div>
                                        </div>
                                    </div> */}
                                </div>
                                <div className="form-field">
                                    <label>Category</label>
                                    <select name="dietary-preferences" id="dietary-preferences">
                                        <option value="" hidden>--Select Category--</option>
                                        <option value="1">Vegan</option>
                                        <option value="8">Vegetarian</option>
                                        <option value="2">Paleo</option>
                                        <option value="3">Lactose Intolerance</option>
                                        <option value="4">Raw Food</option>
                                        <option value="5">Dairy-free</option>
                                        <option value="6">Gluten free</option>
                                        <option value="7">Pescatarian</option>
                                        <option value="8">Keto</option>
                                    </select>
                                </div>
                                <div className="form-field">
                                    <label>Quantity In Stock</label>
                                    <input type="text" name="" placeholder='Enter the Amount of Your Product Available in Stock...' id="" />
                                </div>                            
                                <div className="form-field text-right">
                                    <input type="submit" className="btn btn-primary" value="Submit" />
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="recentOrders">
                        <div className="cardHeader">
                            <h2>List of Products</h2>
                            <a href="#" className="btn">View All</a>
                        </div>
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Price</th>
                                    <th>Category</th>
                                    <th>Quantity in Stock</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Star Refrigerator</td>
                                    <td>$ 1200</td>
                                    <td>Paid</td>
                                    <td>Delivered</td>
                                    <td>Delivered</td>
                                    <td>Delivered</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>        
        </>

    )
}
