import React from 'react'
import './style.css'

export default function Customers() {
    return (
        <div className="card">
            <div className="cardBody details">
                <div className="customerInfo">
                    <div className="cardHeader">
                        <h2>List of Star Customers</h2>
                        {/* <a href="#" class="btn">View All</a> */}
                    </div> 
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Gender</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Number of Orders</th>
                                <th>Order Details</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Star Refrigerator</td>
                                <td>sfkldsfh</td>
                                <td>$ 1200</td>
                                <td>$ 1200</td>
                                <td>Paid</td>
                                <td>dfdf</td>
                            </tr>
                        </tbody>
                    </table> 
                </div>
            </div>
        </div>
    )
}
