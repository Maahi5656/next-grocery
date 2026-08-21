"use client"

import React from 'react'
import './style.css'

import { useState, useEffect } from 'react'
import axios from 'axios'


export default function Messages() {

    const [message, setMessage] = useState([]);

    const getMessage=async()=>{ 
        try{
            const response = await axios.get(`${process.env.NEXT_PUBLIC_APP_URL}/api/message`);
            const customerMessages = response.data;

            console.log("Customer Messages", customerMessages);
            
            setMessage(response.data);

        }catch(error){
            console.log(error.message)
        }
    }

    useEffect(()=>{
        getMessage();
    }, []);


    return (
        <div className="card">
            <div className="cardBody details">
                <div className="customerInfo">
                    <div className="cardHeader">
                        <h2>List of Messages From Customers</h2>
                    </div> 
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Subject</th>
                                <th>Message</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                message.map((message, index)=>{
                                    return (
                                        <tr key={index}>
                                            <td>{ message.customer_name }</td>
                                            <td>{ message.customer_email }</td>
                                            <td>{ message.customer_phone }</td>
                                            <td>{ message.subject }</td>
                                            <td>{ message.message_info }</td>
                                        </tr>
                                    )
                                })
                            }

                        </tbody>
                    </table> 
                </div>
            </div>
        </div>
    )
}
