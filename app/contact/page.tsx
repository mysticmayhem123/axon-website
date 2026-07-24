'use client';

import React from 'react';
import dynamic from 'next/dynamic';

// Dynamically import the map to prevent Server-Side Rendering (SSR) issues with Leaflet
const LocationsMap = dynamic(() => import('@/components/LocationsMap'), {
    ssr: false,
    loading: () => (
        <div className="h-[500px] w-full bg-zinc-900/50 rounded-xl animate-pulse flex items-center justify-center text-zinc-500 border border-zinc-800">
            <span className="font-light tracking-widest uppercase text-sm">Loading Map...</span>
        </div>
    ),
});

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-zinc-950 flex flex-col items-center py-32 px-6 md:px-12 font-sans">

            {/* Minimalist Header */}
            <div className="text-center mb-24">
                <h1 className="text-3xl md:text-5xl font-light text-white tracking-[0.2em] uppercase mb-6">
                    Contact
                </h1>
                {/* Subtle Champagne Accent Line */}
                <div className="w-16 h-[1px] bg-axon-red mx-auto"></div>
            </div>

            {/* Information Grid */}
            <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 text-center mb-24">

                {/* Email */}
                <div className="flex flex-col items-center group">
                    <span className="text-axon-red text-xs uppercase tracking-widest mb-4 font-medium">Email Inquiries</span>
                    <a href="mailto:cust.support@axonelcorp.com" className="text-zinc-300 font-light text-lg tracking-wide hover:text-white transition-colors duration-300">
                        cust.support@axonelcorp.com
                    </a>
                </div>

                {/* Phone */}
                <div className="flex flex-col items-center group">
                    <span className="text-axon-red text-xs uppercase tracking-widest mb-4 font-medium">Phone Number</span>
                    <a href="tel:+9108028362424" className="text-zinc-300 font-light text-lg tracking-wide hover:text-white transition-colors duration-300">
                        +91 080 2836 2424
                    </a>
                </div>
                <div className="flex flex-col items-center group">
                    <span className="text-axon-red text-xs uppercase tracking-widest mb-4 font-medium">Customer Support</span>
                    <a href="tel:+919035269806" className="text-zinc-300 font-light text-lg tracking-wide hover:text-white transition-colors duration-300">
                        +91 903 5226 9806
                    </a>
                </div>

                {/* Hours */}
                <div className="flex flex-col items-center">
                    <span className="text-axon-red text-xs uppercase tracking-widest mb-4 font-medium">Operating Hours</span>
                    <p className="text-zinc-300 font-light text-lg tracking-wide">
                        Mon &ndash; Sat <br /> 9:00 AM &ndash; 5:00 PM
                    </p>
                </div>
            </div>

            {/* Map Section */}
            <div className="max-w-6xl w-full mb-32">
                <div className="mb-10 text-center">
                    <h2 className="text-xl text-white font-light tracking-widest uppercase mb-2">Our Locations</h2>
                    <p className="text-zinc-500 font-light text-sm">Find us across India</p>
                </div>
                <LocationsMap />
            </div>

            {/* Minimalist Social Bar */}
            <div className="flex items-center gap-10">

                {/* Facebook */}
                <a href="https://www.facebook.com/axonelcorp" className="text-zinc-500 hover:text-blue-500 transition-colors duration-300" aria-label="Facebook">
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                    </svg>
                </a>

                {/* Instagram */}
                <a href="https://www.instagram.com/axon_electric_corporation" className="text-zinc-500 hover:text-pink-500 transition-colors duration-300" aria-label="Instagram">
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                </a>

                {/* YouTube */}
                <a href="https://www.youtube.com/@Axon_Electric_Corp" className="text-zinc-500 hover:text-axon-red transition-colors duration-300" aria-label="YouTube">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path>
                        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                    </svg>
                </a>
            </div>

        </div>
    );
}