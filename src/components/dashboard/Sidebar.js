import React from 'react'

import Link from 'next/link'

const Sidebar = () => {
    return (
        <>
            <div className="navigation">
                <ul>
                    <li >
                        <a href="#">
                            <span className="icon">
                                <i className="fas fa-shopping-basket" aria-hidden="true"></i>
                            </span>
                            <span className="title">
                                <h2>Groco</h2>
                            </span>
                        </a>
                    </li>
                    <li>
                        <Link href="/dashboard">
                            <span className="icon">
                                <i className="fas fa-home" aria-hidden="true"></i>
                            </span>
                            <span className="title">Dashboard</span>
                        </Link>    
                    </li>
                    <li>
                        <Link href="/category">
                            <span className="icon">
                                <i className="fas fa-solid fa-layer-group"></i>
                            </span>
                            <span className="title">Category</span>
                        </Link>
                    </li>
                    <li>
                        <Link href="/inventory">
                            <span className="icon">
                                {/* <i className="fas fa-users" aria-hidden="true"></i> */}
                                <i className="fas fa-solid fa-tag"></i>
                            </span>
                            <span className="title">Products</span>
                        </Link>
                    </li>
                    <li>
                        <Link href="/customers">
                            <span className="icon">
                                <i className="fas fa-users" aria-hidden="true"></i>
                            </span>
                            <span className="title">Customers</span>
                        </Link>
                    </li>
                    <li>
                        <Link href="/messages">
                            <span className="icon">
                                <i className="fas fa-comment" aria-hidden="true"></i>
                            </span>
                            <span className="title">Message</span>
                        </Link>   
                    </li>
                    <li>
                        <a href="#">
                            <span className="icon">
                                <i className="fas fa-info-circle" aria-hidden="true"></i>
                            </span>
                            <span className="title">Help</span>
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <span className="icon">
                                <i className="fas fa-cog" aria-hidden="true"></i>
                            </span>
                            <span className="title">Settings</span>
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <span className="icon">
                                <i className="fas fa-unlock-alt" aria-hidden="true"></i>
                            </span>
                            <span className="title">Password</span>
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <span className="icon">
                                <i className="fas fa-sign-out" aria-hidden="true"></i>
                            </span>
                            <span className="title">Sign Out</span>
                        </a>
                    </li>
                </ul>
            </div>        
        </>
    )
}

export default Sidebar