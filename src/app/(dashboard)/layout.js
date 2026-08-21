"use client"

import React from 'react'

import { Poppins } from "next/font/google"
import Script from "next/script"

import { useState, useEffect } from 'react'

import Header from '@/components/dashboard/Header'
import Sidebar from '@/components/dashboard/Sidebar'
import Loader from '@/components/loader/Loader'
import ToastProvider from '@/components/ToastProvider'

import '../dashboard.css'


export default function DashboardLayout({children}) {
    
    const [isLoading, setIsLoading] = useState(true);

    useEffect(()=>{
        const preloader=()=>{
            setTimeout(()=>{
                setIsLoading(false);
            }, 2000);
        }
        preloader();
    }, [])
    
    return (
        <>
            <html lang="en">
                <body>
                    <head>
                        <Script src="https://kit.fontawesome.com/b23c7cc76f.js" crossOrigin="anonymous" strategy="afterInteractive"/>
                    </head>
                    <ToastProvider />
                    {
                        isLoading ? (
                            <Loader />
                        ) : (
                            <div className="container">
                                {/* Left Navbar */}
                                <Sidebar />
                                {/* ------- */}
                                <div className="main">
                                    <Header />
                                    { children } 
                                </div>
                            </div>
                        )
                    }
                </body>
            </html>
        </>
    )
}
