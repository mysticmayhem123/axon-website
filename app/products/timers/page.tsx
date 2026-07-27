"use client";
import { motion } from "framer-motion";
import Link from "next/link";

// Data Extracted from Image
const standardTimers = [
    { product: "STAR DELTA TIMER", code: "ATA-SD1", desc: "Star Delta, 24-240V AC/DC, 2C/O 8A Time Range: T1(star):0.1-10m T2 (Star-Delta): 75 ms /150 ms" },
    { product: "ON/OFF DELAY TIMER", code: "ATA-ON/ ATA-OFF", desc: "ON/OFF Delay, 24-240VAC/DC, 1C/O 8A, 0.1-1s, 1-10s, 0.1m-1m, 1m-10m, 0.3s-30s, 0.6s-60s" }
];

const analogueDigitalTimers = [
    { code: "ATA-D", desc: "1 C/O, 16A, 250VAC, Daily Timer", type: "Analogue" },
    { code: "ATD-W", desc: "1 C/O, 16A, 250VAC, LCD Display Weekly Timer", type: "Digital" }
];

export default function TimersPage() {
    return (
        <div className="w-full min-h-screen bg-black py-16 px-6">
            <div className="max-w-7xl mx-auto">

                {/* Breadcrumbs */}
                <div className="text-xs font-mono text-zinc-500 mb-8 uppercase tracking-widest">
                    <Link href="/products/relay-timers" className="hover:text-axon-red transition-colors">&larr; Back to Branches</Link>
                </div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-12 border-b border-zinc-800 pb-8">
                    <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">Timers</h1>
                    <p className="text-zinc-400 text-sm max-w-2xl">Precision Star-Delta timing, delay relays, and programmable daily/weekly cycles available in both analogue and digital interfaces.</p>
                </motion.div>

                {/* Dual Video Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8"
                >
                    {/* Analogue Video Player */}
                    <div className="w-full bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-2xl relative group">
                        <div className="absolute top-5 left-5 z-10 bg-black/80 backdrop-blur-md px-3 py-1 border border-zinc-500 text-xs font-bold text-zinc-300 rounded-sm uppercase tracking-wider pointer-events-none">
                            Analogue Series
                        </div>
                        <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            controls
                            className="w-full aspect-video object-cover rounded-sm bg-black"
                            poster="/axon-logo.png"
                        >
                            <source src="/analog-timer.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>

                    {/* Digital Video Player */}
                    <div className="w-full bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-2xl relative group">
                        <div className="absolute top-5 left-5 z-10 bg-black/80 backdrop-blur-md px-3 py-1 border border-axon-red text-xs font-bold text-axon-red rounded-sm uppercase tracking-wider pointer-events-none">
                            Digital Series
                        </div>
                        <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            controls
                            className="w-full aspect-video object-cover rounded-sm bg-black"
                            poster="/axon-logo.png"
                        >
                            <source src="/Axon-digi.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                </motion.div>

                {/* Features & Dual Download Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                    className="w-full bg-zinc-900/50 border border-zinc-800 p-8 rounded-sm mb-16 flex flex-col xl:flex-row items-center justify-between gap-8"
                >
                    <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-3">Precision Control Logic</h3>
                        <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                            Designed for seamless Star-Delta transitions and precise delay management, our timers guarantee exact operational sequences for your automated panels.
                        </p>
                        <div className="flex flex-wrap gap-6">
                            <span className="flex items-center gap-2 text-xs text-zinc-300"><span className="w-1.5 h-1.5 bg-axon-red rounded-full"></span> 24-240V AC/DC</span>
                            <span className="flex items-center gap-2 text-xs text-zinc-300"><span className="w-1.5 h-1.5 bg-axon-red rounded-full"></span> Daily/Weekly Cycles</span>
                            <span className="flex items-center gap-2 text-xs text-zinc-300"><span className="w-1.5 h-1.5 bg-axon-red rounded-full"></span> Microcontroller Logic</span>
                        </div>
                    </div>

                    {/* Dual Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full xl:w-auto">
                        <a
                            href="/timer-analog-brochure.pdf"
                            download
                            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-3 px-6 py-4 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 hover:text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 rounded-sm"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                <polyline points="7 10 12 15 17 10"></polyline>
                                <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                            Analog Brochure
                        </a>
                        <a
                            href="/timers-digital-brochure.pdf"
                            download
                            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-3 px-6 py-4 bg-axon-red hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(211,47,47,0.4)] hover:shadow-[0_0_30px_rgba(211,47,47,0.6)] rounded-sm"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                <polyline points="7 10 12 15 17 10"></polyline>
                                <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                            Digital Brochure
                        </a>
                    </div>
                </motion.div>

                {/* DELAY & STAR DELTA TIMERS (HSN: 85364900) */}
                <div className="mb-12">
                    <div className="flex justify-between items-end mb-6 border-l-4 border-zinc-500 pl-4">
                        <h2 className="text-xl font-bold text-white">Delay & Star Delta</h2>
                        <span className="text-xs font-mono text-zinc-500">HSN: 85364900</span>
                    </div>
                    <div className="w-full overflow-x-auto bg-zinc-900/50 border border-zinc-800 rounded-sm">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                            <tr className="bg-zinc-900 border-b-2 border-zinc-500 text-xs uppercase tracking-widest text-white">
                                <th className="py-5 px-6 w-1/4">Product</th>
                                <th className="py-5 px-6 w-1/4">Item Code</th>
                                <th className="py-5 px-6 w-1/2">Description</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800 text-sm text-zinc-300">
                            {standardTimers.map((item, i) => (
                                <tr key={i} className="hover:bg-zinc-800/50"><td className="py-4 px-6 font-bold">{item.product}</td><td className="py-4 px-6 text-zinc-400 font-mono">{item.code}</td><td className="py-4 px-6">{item.desc}</td></tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* PROGRAMMABLE TIMERS (HSN: 91070000) */}
                <div className="mb-12">
                    <div className="flex justify-between items-end mb-6 border-l-4 border-axon-red pl-4">
                        <h2 className="text-xl font-bold text-white">Analogue / Digital Programmers</h2>
                        <span className="text-xs font-mono text-zinc-500">HSN: 91070000</span>
                    </div>
                    <div className="w-full overflow-x-auto bg-zinc-900/50 border border-zinc-800 rounded-sm">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                            <tr className="bg-zinc-900 border-b-2 border-axon-red text-xs uppercase tracking-widest text-white">
                                <th className="py-5 px-6 w-1/4">Type</th>
                                <th className="py-5 px-6 w-1/4">Item Code</th>
                                <th className="py-5 px-6 w-1/2">Description</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800 text-sm text-zinc-300">
                            {analogueDigitalTimers.map((item, i) => (
                                <tr key={i} className="hover:bg-zinc-800/50"><td className={`py-4 px-6 font-bold ${item.type === 'Digital' ? 'text-axon-red' : 'text-zinc-400'}`}>{item.type}</td><td className="py-4 px-6 text-white font-mono">{item.code}</td><td className="py-4 px-6">{item.desc}</td></tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
}