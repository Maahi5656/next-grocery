import React from 'react'

const Footer = () => {
    return (
        <>
            <footer>
                <div className="footer-content">
                    <div className="container">
                        <div className="row mx-3">
                            <div className="col-md-3 mb-3">
                                <h2 className="logo">Groco<i className="fas fa-shopping-basket"></i></h2>
                                <p>Lorem Ipsum Dolor, Sit Amet Consectetur Adipisicing Elit. Aliquam, Saepe.</p>
                                <div className="icons">
                                    <a href="#" className="fab fa-facebook"></a>
                                    <a href="#" className="fab fa-twitter"></a>
                                    <a href="#" className="fab fa-instagram"></a>
                                    <a href="#" className="fab fa-linkedin"></a>
                                </div>
                            </div>
                            <div className="col-md-3 mb-3">
                                <h2>Contact Info</h2>
                                <ul>
                                    <li>
                                        <a href="" className="link"><i className="fas fa-phone"></i>+123-456-789</a>
                                    </li>
                                    <li className="link">
                                        <a href=""><i className="fas fa-envelope"></i>ajwadmaahi56@gmail.com</a>
                                    </li>
                                    <li className="link">
                                        <a href=""><i className="fas fa-map-marker-alt"></i>Dhaka, Bangladesh</a>
                                    </li>
                                </ul>
                            </div>
                            <div className="col-md-3 mb-3">
                                <h2>Quick Links</h2>
                                <ul>
                                    <li>
                                        <a href="" className="link"><i className="fas fa-arrow-right"></i>Home</a>
                                    </li>
                                    <li className="link">
                                        <a href=""><i className="fas fa-arrow-right"></i>Feature</a>
                                    </li>
                                    <li className="link">
                                        <a href=""><i className="fas fa-arrow-right"></i>Products</a>
                                    </li>
                                    <li className="link">
                                        <a href=""><i className="fas fa-arrow-right"></i>Categories</a>
                                    </li>
                                    <li className="link">
                                        <a href=""><i className="fas fa-arrow-right"></i>Blogs</a>
                                    </li>
                                </ul>
                            </div>
                            <div className="col-md-3 mb-3">
                                <h2>Newsletter</h2>
                                <p className="mb-0">Subscribe For Latest Updates</p>
                                <input type="email" name="" id="" placeholder="Enter Your Email..." />
                                <button className="button mt-2">Subscribe</button>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>        
        </>
    )
}

export default Footer