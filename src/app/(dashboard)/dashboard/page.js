import React from 'react'

export default function Dashboard() {
    return (
        <>
            <div className="cardBox">
                <div className="card">
                    <div>
                        <div className="numbers">1,042</div>
                        <div className="cardName">Daily Views</div>
                    </div>
                    <div className="iconBox">
                        <i className="fas fa-eye" aria-hidden="true"></i>
                    </div>
                </div>
                <div className="card">
                    <div>
                        <div className="numbers">80</div>
                        <div className="cardName">Sales</div>
                    </div>
                    <div className="iconBox">
                        <i className="fas fa-cart-plus" aria-hidden="true"></i>
                    </div>
                </div>
                <div className="card">
                    <div>
                        <div className="numbers">208</div>
                        <div className="cardName">Comments</div>
                    </div>
                    <div className="iconBox">
                        <i className="fas fa-commenting" aria-hidden="true"></i>
                    </div>
                </div>
                <div className="card">
                    <div>
                        <div className="numbers">$ 1065</div>
                        <div className="cardName">Earning</div>
                    </div>
                    <div className="iconBox">
                        <i className="fas fa-usd" aria-hidden="true"></i>
                    </div>
                </div>
            </div>    
            <div className="details">
                <div className="recentOrders">
                    <div className="cardHeader">
                        <h2>Recent Orders</h2>
                        <a href="#" className="btn">View All</a>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Price</th>
                                <th>Payment</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Star Refrigerator</td>
                                <td>$ 1200</td>
                                <td>Paid</td>
                                <td><span className="status delivered">Delivered</span></td>
                            </tr>
                            <tr>
                                <td>Window Coolers</td>
                                <td>$ 110</td>
                                <td>Due</td>
                                <td><span className="status pending">Pending</span></td>
                            </tr>
                            <tr>
                                <td>Speakers</td>
                                <td>$ 60</td>
                                <td>Paid</td>
                                <td><span className="status returned">Returned</span></td>
                            </tr>
                            <tr>
                                <td>HP Laptop</td>
                                <td>$ 600</td>
                                <td>Due</td>
                                <td><span className="status inprogress">In Process</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="recentCustomers">
                    <div className="cardHeader">
                        <h2>Recent Customers</h2>
                        {/* <a href="#" class="btn">View All</a> */}
                    </div>
                    <table>
                        <tbody>
                            <tr>
                                <td width="60px">
                                    <div className="imgBx">
                                        <img src="img/profile-1.png" alt="" />
                                    </div>
                                </td>
                                <td>
                                    <h4>David<br /><span>Italy</span></h4>
                                </td>
                            </tr>
                            <tr>
                                <td width="60px">
                                    <div className="imgBx">
                                        <img src="img/profile-2.png" alt="" />
                                    </div>
                                </td>
                                <td>
                                    <h4>David<br /><span>Italy</span></h4>
                                </td>
                            </tr>
                            <tr>
                                <td width="60px">
                                    <div className="imgBx">
                                        <img src="img/profile-3.png" alt="" />
                                    </div>
                                </td>
                                <td>
                                    <h4>David<br /><span>Italy</span></h4>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>        
        </>
    )
}
