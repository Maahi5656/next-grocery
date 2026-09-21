"use client"

import React from 'react'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'

import './style.css'
import '../../globals.css'

const Register = () => {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");  
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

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

        // const username = username;
        // const email = email;
        // const password = password;
        // const confirm_password = confirmPassword;

        // const username = e.target[0].value;
        // const email = e.target[1].value;
        // const password = e.target[2].value;
        // const confirm_password = e.target[3].value;

        if(!username){
            toast.error("Username is required!");
            return;
        }

        if(!validEmail(email)){
            toast.error("Email Is Invalid. Please Try Again");
            return;
        }

        if(!password || password.length <=8){
            toast.error("Password is required and must be greater than 8");
            return;
        }

        if(!confirmPassword){
            toast.error("Confirm Password Is Required");
            return;
        }

        if(password !== confirmPassword){
            toast.error("Password and Password Confirmation not matching");
            return;
        }

        try{
            const response = await fetch('/api/register', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username,
                    email,
                    password
                })
            });

            const data = await response.json();

            if(!response.ok){
                toast.error(data.message || "Registration Failed");
                return;
            }

            toast.success(data.message || "Registered Successfully");

            // if(response?.status === 400){
            //     toast.error("This Email is Already Registered");
            //     return;
            // }

            // if(response?.status === 200){
                
            //     router.push('/login');
            // }

            setUsername("");
            setEmail("");
            setPassword("");
            setConfirmPassword("");

            router.push('/login');
        }
        catch(error){
            console.log("Error: ", error);
        }



    }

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
                                <form onSubmit={handleSubmit}>
                                    <div className="row">
                                        {/* <div className="col-12">
                                            <div className="form-group">
                                                <input className="form-control m-0" type="text" name="user_fullname" placeholder="Full Name" />
                                            </div>
                                        </div> */}
                                        <div className="col-12">
                                            <div className="form-group">
                                                <input className="form-control m-0" type="text" name="user_username" value={username}  onChange={(e)=>setUsername(e.target.value)} placeholder="Username" />
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-group">
                                                <input className="form-control m-0" type="text" name="user_email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" />
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-group">
                                                <input className="form-control m-0" type="password" name="user_password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" />
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-group">
                                                <input className="form-control m-0" type="password" name="user_confirm_password" value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)} placeholder="Confirm Password" />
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