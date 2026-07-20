"use client";
import React, { useState } from 'react';

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState<'events' | 'blogs'>('events');

    // Note: In a real app, you would wrap this whole page in a session check
    // e.g., if (!session || !session.user.email.endsWith('@axonelcorp.com')) return <AccessDenied />

    return (
        <div className="min-h-screen bg-zinc-950 py-32 px-6 md:px-12 font-sans">

            {/* Header */}
            <div className="text-center mb-16">
                <h1 className="text-2xl md:text-4xl font-light text-white tracking-[0.2em] uppercase mb-4">
                    Internal Portal
                </h1>
                <div className="w-16 h-[1px] bg-axon-red mx-auto mb-6"></div>
                <p className="text-zinc-500 font-light text-sm tracking-widest uppercase">
                    Authorized Personnel Only
                </p>
            </div>

            <div className="max-w-4xl mx-auto">

                {/* Navigation Tabs */}
                <div className="flex border-b border-zinc-800 mb-12">
                    <button
                        onClick={() => setActiveTab('events')}
                        className={`flex-1 py-4 text-sm tracking-widest uppercase transition-colors duration-300 ${
                            activeTab === 'events'
                                ? 'text-axon-red border-b-2 border-axon-red font-medium'
                                : 'text-zinc-500 hover:text-zinc-300'
                        }`}
                    >
                        Upload Event Photos
                    </button>
                    <button
                        onClick={() => setActiveTab('blogs')}
                        className={`flex-1 py-4 text-sm tracking-widest uppercase transition-colors duration-300 ${
                            activeTab === 'blogs'
                                ? 'text-axon-red border-b-2 border-axon-red font-medium'
                                : 'text-zinc-500 hover:text-zinc-300'
                        }`}
                    >
                        Publish News & Insights
                    </button>
                </div>

                {/* Upload Interface */}
                <div className="bg-zinc-900/50 border border-zinc-800 p-8 md:p-12 rounded-sm shadow-2xl">
                    <h2 className="text-white text-xl font-light mb-8">
                        {activeTab === 'events' ? 'New Event Gallery' : 'New Insight Publication'}
                    </h2>

                    <form className="flex flex-col gap-6">

                        {/* Title Input */}
                        <div className="flex flex-col gap-2">
                            <label className="text-xs text-axon-red uppercase tracking-widest font-medium">Title</label>
                            <input
                                type="text"
                                placeholder={activeTab === 'events' ? "e.g., Annual Tech Expo 2026" : "e.g., Q3 Market Analysis"}
                                className="bg-zinc-950 border border-zinc-800 text-zinc-300 p-4 outline-none focus:border-axon-red transition-colors font-light"
                            />
                        </div>

                        {/* Date Input */}
                        <div className="flex flex-col gap-2">
                            <label className="text-xs text-axon-red uppercase tracking-widest font-medium">Date</label>
                            <input
                                type="date"
                                className="bg-zinc-950 border border-zinc-800 text-zinc-300 p-4 outline-none focus:border-axon-red transition-colors font-light color-scheme-dark"
                            />
                        </div>

                        {/* File Upload Zone */}
                        <div className="flex flex-col gap-2 mt-4">
                            <label className="text-xs text-axon-red uppercase tracking-widest font-medium">
                                {activeTab === 'events' ? 'Upload Images (.jpg, .png)' : 'Upload Document (.pdf)'}
                            </label>
                            <div className="border-2 border-dashed border-zinc-800 hover:border-axon-red transition-colors p-12 flex flex-col items-center justify-center cursor-pointer bg-zinc-950/50 group">
                                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-600 group-hover:text-[#E5D3B3] mb-4 transition-colors">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                    <polyline points="17 8 12 3 7 8"></polyline>
                                    <line x1="12" y1="3" x2="12" y2="15"></line>
                                </svg>
                                <span className="text-zinc-500 font-light text-sm text-center">
                  Drag and drop files here, or <span className="text-axon-red">browse</span>
                </span>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="button"
                            className="mt-8 bg-white text-zinc-950 hover:bg-axon-red font-medium uppercase tracking-widest py-4 transition-colors duration-300"
                        >
                            Upload to Server
                        </button>

                    </form>
                </div>

            </div>
        </div>
    );
}