import React from 'react'

import './style.css'
import '../../globals.css'

const Contact = () => {
    return (
        <>
            <section className="products-banner">
                <div className="products-banner-content">
                    <div className="container text-center">
                        <h4>Contact Us</h4>
                    </div>
                </div>
            </section>
            <section className="contact-us-section body-section">
                <div className="contact-section-content">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-3 col-md-6 col-sm-12">
                                <div className="contact-card">
                                    <div className="icon">
                                        <i className="fas fa-phone"></i>
                                    </div>                           
                                    <h2>Phone</h2>
                                    <p>+1 234 567 8910</p>
                                    <p>+1 234 567 8910</p>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12">
                                <div className="contact-card">
                                    <div className="icon">
                                        <i className="fas fa-envelope"></i>
                                    </div>
                                    <h2>Email</h2>
                                    <p>ajwdmhi@gmail.com</p>
                                    <p>ajwdmhi@gmail.com</p>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12">
                                <div className="contact-card">
                                    <div className="icon">
                                        <i className="fas fa-map-marker-alt"></i>
                                    </div>
                                    <h2>Address</h2>
                                    <p>123 Frest Market</p>
                                    <p>ajwdmhi@gmail.com</p>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12">
                                <div className="contact-card">
                                    <div className="icon">
                                        <i className="fas fa-clock"></i>
                                    </div>
                                    <h2>Working Hours</h2>
                                    <p>Mon-Fri 9:30 am - 12:00 pm</p>
                                    <p>Mon-Fri 9:30 am - 12:00 pm</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="contact-form-section body-section">
                <div className="contact-form-content">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-6 col-md-12 col-sm-12">
                                <div className="contact-form">
                                        <h2>Send Us A Message</h2>
                                        <p>We usually respond within 24 hours</p>
                                    <form action="">
                                        <fieldset className="mb-3">
                                            <label htmlFor="fullname">Full Name</label>
                                            <input type="text" name="fullname" placeholder="Full Name" />
                                        </fieldset>
                                        <fieldset className="mb-3">
                                            <label htmlFor="fullname">Email</label>
                                            <input type="email" name="useremail" placeholder="Email" />
                                        </fieldset>
                                        <fieldset className="mb-3">
                                            <label htmlFor="phone">Phone</label>
                                            <input type="tel" name="phone" placeholder="Phone" />
                                        </fieldset>
                                        <fieldset className="mb-3">
                                            <label htmlFor="">Message</label>
                                            <textarea name="usermessage" id=""></textarea>
                                        </fieldset>
                                        <fieldset>
                                            <input type="submit" value="Submit" />
                                        </fieldset>
                                    </form>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12">
                                <div className="store-location">
                                    {/* <iframe src="" frameborder="0"></iframe> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>        
        </>
    )
}

export default Contact