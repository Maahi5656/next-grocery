import React from 'react'

import Link from 'next/link'

import './style.css'
import '../../globals.css'

const Register = () => {
    return (
        <>
            <section className="products-banner">
                <div className="products-banner-content">
                    <div className="container text-center">
                        <h4>Register</h4>
                    </div>
                </div>
            </section>
            <section className="sign-up-area ptb-100">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="contact-form-action">
                                <div className="form-heading text-center">
                                    <h3 className="form-title">Create Your Account</h3>
                                </div>
                                <form method="post">
                                    <div className="row">
                                        <div className="col-12">
                                            <div className="form-group">
                                                <input className="form-control m-0" type="text" name="user_fullname" placeholder="Full Name" />
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-group">
                                                <input className="form-control m-0" type="text" name="user_username" placeholder="Username" />
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-group">
                                                <input className="form-control m-0" type="text" name="user_email" placeholder="Email" />
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-group">
                                                <input className="form-control m-0" type="password" name="user_password" placeholder="Password" />
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-group">
                                                <input className="form-control m-0" type="password" name="user_confirm_password" placeholder="Confirm Password" />
                                            </div>
                                        </div>                                        
                                        {/* <div className="col-lg-6 col-md-6 form-condition">
                                            <div className="agree-label">
                                                <input type="checkbox" id="chb1" />
                                                <label for="chb1">Remember Me</label>
                                            </div>
                                        </div> */}
                                        {/* <div className="col-lg-6 col-md-6" style={{"line-height": 1.25}}>
                                            <a className="forget" href="#">Forgot my password?</a>
                                        </div> */}
                                        <div className="col-12 my-3">
                                            <button className="default-btn" type="submit">
                                            Register
                                            </button>
                                        </div>
                                        <div className="col-12">
                                            <p className="account-desc">Already Have An Account?   <Link href="/login">Login</Link></p>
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

export default Register