import React from 'react'

import './style.css'
import '../../globals.css'

const Login = () => {
    return (
        <>
            <section className="products-banner">
                <div className="products-banner-content">
                    <div className="container text-center">
                        <h4>Contact Us</h4>
                    </div>
                </div>
            </section>
            <section className="sign-up-area ptb-100">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="contact-form-action">
                                <div className="form-heading text-center">
                                    <h3 className="form-title">Login to your account</h3>
                                </div>
                                <form method="post">
                                    <div className="row">
                                        <div className="col-12">
                                            <div className="form-group">
                                                <input className="form-control m-0" type="text" name="name" placeholder="Username or Email" />
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-group">
                                                <input className="form-control m-0" type="password" name="password" placeholder="Password" />
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6" style={{"lineHeight": 1.25}}>
                                            <a className="forget" href="#">Forgot my password?</a>
                                        </div>
                                        <div className="col-12 my-3">
                                            <button className="default-btn" type="submit">
                                            Log In Now
                                            </button>
                                        </div>
                                        <div className="col-12">
                                            <p className="account-desc">Not a member?   <a href="sign-up.html">Register</a></p>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Login