"use client"

import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
// import { NextResponse } from 'next/server'

import './style.css'
import '../../globals.css'

const Contact = () => {

    const [user, setUser] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [subject, setSubject] = useState("");
    const [userMessage, setUserMessage] = useState("");


    const handleMessage=async(e)=>{

        e.preventDefault();

        try{
            const response = await axios.post(`${process.env.NEXT_PUBLIC_APP_URL}/api/message`, { 
                customer_name: user, 
                customer_email: email, 
                customer_phone: phone, 
                subject, 
                message_info: userMessage
            });

            console.log(response.data.message);

            setUser("");
            setEmail("");
            setPhone("");
            setSubject("");
            setUserMessage("");

            toast.success("Message Sent Successfully");



        }catch(error){
            console.error("Message Error:", error.response?.data || error.message);
            // NextResponse.json({message: error.message},{status: 500});
            toast.error(error.response?.data?.message || "Message Not Sent");
        }

    }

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
                                    <form onSubmit={handleMessage} className="send-message-form">
                                        <div className="row">
                                            <div className="col-lg-12 col-md-12 col-sm-12">
                                                <fieldset className="mb-3">
                                                    <label htmlFor="fullname">Full Name</label>
                                                    <input type="text" name="fullname" placeholder="Full Name" value={user} onChange={(event)=>setUser(event.target.value)} required/>
                                                </fieldset>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-lg-6 col-md-6 col-sm-12">
                                                <fieldset className="mb-3">
                                                    <label htmlFor="fullname">Email</label>
                                                    <input type="email" name="useremail" placeholder="Email" value={email} onChange={(event)=>setEmail(event.target.value)} required/>
                                                </fieldset>
                                            </div>
                                            <div className="col-lg-6 col-md-6 col-sm-12">
                                                <fieldset className="mb-3">
                                                    <label htmlFor="phone">Phone</label>
                                                    <input type="tel" name="phone" placeholder="Phone" value={phone} onChange={(event)=>setPhone(event.target.value)} required/>
                                                </fieldset>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-md-12">
                                                <fieldset className="mb-3">
                                                    <label htmlFor="subject">Subject</label>
                                                    <input type="text" name="subject" placeholder="Subject..." value={subject} onChange={(event)=>setSubject(event.target.value)} required/>
                                                </fieldset>
                                            </div>    
                                        </div>
                                        <div className="row">
                                            <div className="col-md-12">
                                                <fieldset className="mb-3">
                                                    <label htmlFor="usermessage">Message</label>
                                                    <textarea name="usermessage" rows="10" cols="50" value={userMessage} onChange={(event)=>setUserMessage(event.target.value)}></textarea>
                                                </fieldset>
                                            </div> 
                                        </div>
                                        <div className="row">
                                            <div className="col-md-12">
                                                <fieldset>
                                                    <button className="button" type="submit" style={{width:"100%"}}>
                                                        <i className="fas fa-solid fa-paper-plane"></i>
                                                        {" "}Send Message
                                                    </button>
                                                </fieldset>
                                            </div>
                                        </div>                                          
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