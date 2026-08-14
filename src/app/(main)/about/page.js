"use client"
import React from 'react'
import Image from 'next/image'

import './style.css'
import '../../globals.css'
// import image01 from '../../../../public/images/cat-1.png'
// import image02 from '../../../../public/images/cat-1.png'
// import image03 from '../../../../public/images/cat-1.png'
// import image04 from '../../../../public/images/cat-1.png'
// import image05 from '../../../../public/images/cat-1.png'
// import image06 from '../../../../public/images/cat-1.png'
// import image07 from '../../../../public/images/cat-1.png'
// import image08 from '../../../../public/images/cat-1.png'

const About = () => {
    return (
        <>
            <section className="products-banner">
                <div className="products-banner-content">
                    <div className="container text-center">
                        <h4>About Us</h4>
                    </div>
                </div>
            </section>
            <section className="about-section-first body-section">
                <div className="about-first-section">
                    <div className="container">
                        <div className="row">
                            <div className="col-md-6">
                                <small className="orange-bg">Our Story</small>
                                <h2>We Bring Fresh & Organic Products To Your Table</h2>
                                <p>Founded in 2016, Groco started with a simple belief — everyone deserves access to fresh, nutritious food. We partner with local farms to deliver the best seasonal produce straight to your home.

Our commitment goes beyond groceries. We champion sustainable farming, fair trade, and community well-being — because good food starts with good values.</p>
                                <a href="#" className="shop-now-button">Shop Now</a>
                            </div>
                            <div className="col-md-6">
                                <div className="row">
                                    <div className="col-md-6 col-sm-6">
                                        <div className="about-small-img">
                                             <Image src="/images/vegetable.png" alt="Vegetables" width={200} height={200} />
                                        </div>
                                    </div>
                                    <div className="col-md-6 col-sm-6">
                                        <div className="about-small-img">
                                            <Image src="/images/fruits.png" alt="Fresh Fruits" width={200} height={200} />
                                        </div>
                                    </div>
                                    <div className="col-md-6 col-sm-6">
                                        <div className="about-small-img">
                                            <Image src="/images/dairy.png" alt="Dairy Products" width={200} height={200} />
                                        </div>
                                    </div>
                                    <div className="col-md-6 col-sm-6">
                                        <div className="about-small-img">
                                            <Image src="/images/meat.png" alt="Free Meat" width={200} height={200} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="about-section-second body-section">
                <div className="about-second-content">
                    <small className="orange-bg">Our Story</small>
                    <h2 className='section-title'>Our Core Values</h2>
                    <div className="container">
                        <div className="row core-values-content">
                            <div className="col-lg-3 col-md-6 col-sm-12">
                                <div className="core-values-card">
                                    <Image src="/images/feature-img-1.png" width={200} height={200} alt="" style={{display: "inline-block"}} />
                                    <h2>100% Organic</h2>
                                    <p>All our produce is certified organic, sourced directly from trusted farms</p>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12">
                                <div className="core-values-card">
                                    <Image src="/images/feature-img-2.png" width={200} height={200} alt="cat01" style={{display: "inline-block"}} />
                                    <h2>Free Delivery</h2>
                                    <p>Get free delivery on orders above $50. Fresh at your doorstep</p>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12">
                                <div className="core-values-card">
                                    <Image src="/images/feature-img-3.png" width={200} height={200} alt="" style={{display: "inline-block"}} />
                                    <h2>Easy Payment</h2>
                                    <p>Multiple secure payment options for a seamless chechout experience</p>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12">
                                <div className="core-values-card">
                                    <Image src="/images/feature-img-2.png" width={200} height={200} alt="" style={{display: "inline-block"}} />
                                    <h2>Easy Returns</h2>
                                    <p>Not satisfied? Return within 24 hours, no questions asked</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="team-section body-section">
                <div className="team-section-content">
                    <small className="orange-bg">The Team</small>
                    <h2 className='section-title'>Meet Our Experts</h2>
                    <div className="container">
                        <div className="row team-member-info">
                            <div className="col-lg-3 col-md-6 col-sm-12">
                                <div className="member-info-card">
                                    <Image src="/images/fruits.png" alt="" width={200} height={200} />
                                    <div className="member-info-text">
                                        <h2>James Miller</h2>
                                        <p>Founder & CEO</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12">
                                <div className="member-info-card">
                                    <Image src="/images/fruits.png" alt="" width={200} height={200} />
                                    <div className="member-info-text">
                                        <h2>James Miller</h2>
                                        <p>Founder & CEO</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12">
                                <div className="member-info-card">
                                    <Image src="/images/fruits.png" alt="" width={200} height={200} />
                                    <div className="member-info-text">
                                        <h2>James Miller</h2>
                                        <p>Founder & CEO</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12">
                                <div className="member-info-card">
                                    <Image src="/images/fruits.png" alt="" width={200} height={200} />
                                    <div className="member-info-text">
                                        <h2>James Miller</h2>
                                        <p>Founder & CEO</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default About