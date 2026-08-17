import React from 'react'

export default function Category() {
    return (
            <div className="card">
                <div className="details" id="meal-plan-details">
                    <div className="recentCustomers">
                        <div className="cardHeader">
                        </div>
                        <div className="cardBody">
                            <form action="#" className="weekly-meal-form">
                                <div className="header-field">
                                    <h2>Enter New Product Category</h2>
                                    <br />
                                </div>
                                <div className="form-field">
                                    <label>Category Image</label>
                                    <input type="file" name="" id="" />
                                </div>
                                <div className="form-field">
                                    <label>Category Name</label>
                                    <input type="text" name="" placeholder='Enter Name of Your Product Category...' id="" />
                                </div>
                                {/* <hr /> */}
                                <div className="form-field text-right">
                                    <input type="submit" className="btn btn-primary" value="Submit" />
                                </div>
                            </form>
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
                                <tr>
                                    <td>Star Refrigerator</td>
                                    <td>$ 1200</td>
                                    <td>Paid</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>   
    )
}
