import React from 'react'

import Header from '@/components/dashboard/Header'
import Sidebar from '@/components/dashboard/Sidebar'

import '../dashboard.css'

export default function DashboardLayout({children}) {
    return (
        <>
            <html lang="en">
                <body>
                    <div className="container">
                        {/* Left Navbar */}
                        <Sidebar />
                        {/* ------- */}
                        <div className="main">
                            <Header />
                            { children }
                        </div>
                    </div>
                </body>
            </html>

        </>
    )
}
