"use client"

import React from 'react'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'
import { signIn, useSession } from 'next-auth/react'

import './style.css'
import '../../globals.css'

const Login = () => {

    const [error, setError] = useState(""); 

    const router = useRouter();
    const { data:session, status:sessionStatus } = useSession();

    useEffect(()=>{

        if(sessionStatus === "authenticated"){
            router.replace('/');
        }

    },[sessionStatus, router]);

    const validEmail=(email)=>{
        const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

        return emailRegex.test(email);
    }


    const handleSubmit=async(e)=>{
        e.preventDefault();

        const email = e.target[0].value;
        const password = e.target[1].value;

        if(!email){
            toast.error("Email Is Required");
        }

        if(!validEmail(email)){
            toast.error("Email Is Invalid. Please Try Again");
            return;
        }

        if(!password){
            toast.error("Password Is Required");
        }

        try{
            const response = await signIn("credentials", {
                redirect:false,
                email,
                password
            });

            if(response?.error){
                toast.error("Invalid Email Address and Password");
            }

            if(response?.url){
                router.replace('/');
                
            }



        }catch(error){
            console.log(error);
        }

    }

    return (
        <>
            <section className="products-banner">
                <div className="products-banner-content">
                    <div className="container text-center">
                        <h4>Login</h4>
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
                                <form onSubmit={handleSubmit}>
                                    <div className="row">
                                        <div className="col-12">
                                            <div className="form-group">
                                                <input className="form-control m-0" type="text" placeholder="Email..." />
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-group">
                                                <input className="form-control m-0" type="password" placeholder="Password..." />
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
                                            <p className="account-desc">Not a member? <Link href="/register">Register</Link></p>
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