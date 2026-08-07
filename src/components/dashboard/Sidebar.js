import React from 'react'

const Sidebar = () => {
    return (
        <>
            <div className="navigation">
                <ul>
                    <li >
                        <a href="#">
                            <span className="icon">
                                <i className="fas fa-apple" aria-hidden="true"></i>
                            </span>
                            <span className="title"><h2>Brand Name</h2></span>
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <span className="icon">
                                <i className="fas fa-home" aria-hidden="true"></i>
                            </span>
                            <span className="title">Dashboard</span>
                        </a>    
                    </li>
                    <li>
                        <a href="#">
                            <span className="icon">
                                <i className="fas fa-users" aria-hidden="true"></i>
                            </span>
                            <span className="title">Customers</span>
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <span className="icon">
                                <i className="fas fa-comment" aria-hidden="true"></i>
                            </span>
                            <span className="title">Message</span>
                        </a>   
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