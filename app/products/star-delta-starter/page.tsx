"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

// Product Data Array (LP Column Excluded)
const tableData = [
    { hp: "15", kw: "11", current: "22", desc: "Basic version with Built in timer - SDB" },
    { hp: "30", kw: "22", current: "43", desc: "Basic version with Built in timer - SDB" },
    { hp: "40", kw: "30", current: "58", desc: "Basic version with Built in timer - SDB" },
    { hp: "50", kw: "37", current: "72", desc: "Basic version with Built in timer - SDB" },
    { hp: "75", kw: "56", current: "108", desc: "Basic version with Built in timer - SDB" },
    { hp: "100", kw: "75", current: "144", desc: "Basic version with Built in timer - SDB" },
    { hp: "150", kw: "112", current: "216", desc: "Basic version with Built in timer - SDB" },
    { hp: "180", kw: "134", current: "259", desc: "Basic version with Built in timer - SDB" },
    { hp: "15", kw: "11", current: "22", desc: "Intelligent version with Built in timer and OLR and protections - SDZ" },
    { hp: "30", kw: "22", current: "43", desc: "Intelligent version with Built in timer and OLR and protections - SDZ" },
    { hp: "40", kw: "30", current: "58", desc: "Intelligent version with Built in timer and OLR and protections - SDZ" },
    { hp: "50", kw: "37", current: "72", desc: "Intelligent version with Built in timer and OLR and protections - SDZ" },
    { hp: "75", kw: "56", current: "108", desc: "Intelligent version with Built in timer and OLR and protections - SDZ" },
    { hp: "100", kw: "75", current: "144", desc: "Intelligent version with Built in timer and OLR and protections - SDZ" },
    { hp: "150", kw: "112", current: "216", desc: "Intelligent version with Built in timer and OLR and protections - SDZ" },
    { hp: "180", kw: "134", current: "259", desc: "Intelligent version with Built in timer and OLR and protections - SDZ" }
];

export default function StarDeltaStarterPage() {
    return (
        <div className="w-full min-h-screen bg-black py-16 px-6">
            <div className="max-w-7xl mx-auto">

                {/* Breadcrumbs */}
                <div className="text-xs font-mono text-zinc-500 mb-8 uppercase tracking-widest">
                    <Link href="/" className="hover:text-axon-red transition-colors">Home</Link>
                    <span className="mx-2">/</span>
                    <span className="text-white">Products</span>
                    <span className="mx-2">/</span>
                    <span className="text-axon-red">Star Delta Starter</span>
                </div>

                {/* Page Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mb-12 border-b border-zinc-800 pb-8"
                >
                    <div className="inline-block px-3 py-1 mb-4 border border-axon-red text-axon-red font-bold text-xs tracking-[0.2em] uppercase bg-axon-red/10">
                        AX-SD SERIES
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
                        Star Delta <br />
                        <span className="text-zinc-500">Starter.</span>
                    </h1>
                    <p className="text-zinc-400 text-sm md:text-base max-w-2xl leading-relaxed">
                        Engineered for 3-phase AC Motors operating at 380/400 V AC 50 Hz. Featuring a modular design that integrates both contactors and the controller into a single high-efficiency unit.
                    </p>
                </motion.div>

                {/* Media & Resources Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center"
                >
                    <div className="w-full bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-2xl relative group">
                        <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            controls
                            className="w-full aspect-video object-cover rounded-sm bg-black"
                            poster="/axon-logo.png" // Acts as a fallback thumbnail
                        >
                            <source src="/starter.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                    {/* Download & Feature Highlight */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-white">Integrated Modular Design</h3>
                        <p className="text-zinc-400 text-sm leading-relaxed">
                            The AX-SD Series enhances the reliability of the Star Delta function for industrial motors. By unifying the hardware, it reduces wiring complexity and guarantees precise timing for the transitional load switch.
                        </p>

                        <ul className="space-y-3 mb-8">
                            <li className="flex items-center gap-3 text-sm text-zinc-300">
                                <span className="w-1.5 h-1.5 bg-axon-red rounded-full"></span>
                                Supports AC-3 Current Ratings (18-265A)
                            </li>
                            <li className="flex items-center gap-3 text-sm text-zinc-300">
                                <span className="w-1.5 h-1.5 bg-axon-red rounded-full"></span>
                                Available in Basic (SDB) & Intelligent (SDZ) Versions
                            </li>
                            <li className="flex items-center gap-3 text-sm text-zinc-300">
                                <span className="w-1.5 h-1.5 bg-axon-red rounded-full"></span>
                                Built-in OLR & Protections (SDZ Model)
                            </li>
                        </ul>

                        {/* Glowing Download Button */}
                        <a
                            href="/starter.pdf"
                            download
                            className="inline-flex items-center gap-3 px-8 py-4 bg-axon-red hover:bg-red-700 text-white font-bold text-sm uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(211,47,47,0.4)] hover:shadow-[0_0_30px_rgba(211,47,47,0.6)] rounded-sm"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                <polyline points="7 10 12 15 17 10"></polyline>
                                <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                            Download Full Brochure
                        </a>
                    </div>
                </motion.div>

                {/* Data Table */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
                    className="w-full overflow-x-auto bg-zinc-900/50 border border-zinc-800 rounded-sm shadow-2xl"
                >
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                        <tr className="bg-zinc-900 border-b-2 border-axon-red text-xs uppercase tracking-widest text-white font-bold">
                            <th className="py-5 px-6 w-1/6">HP</th>
                            <th className="py-5 px-6 w-1/6">KW</th>
                            <th className="py-5 px-6 w-1/6">Current (A)</th>
                            <th className="py-5 px-6 w-1/2">Description</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800 text-sm text-zinc-300">
                        {tableData.map((item, index) => (
                            <tr key={index} className="hover:bg-zinc-800/50 transition-colors group">
                                <td className="py-4 px-6 font-bold text-white">{item.hp}</td>
                                <td className="py-4 px-6 font-mono text-xs font-semibold group-hover:text-white transition-colors">{item.kw}</td>
                                <td className="py-4 px-6 font-bold text-axon-red">{item.current}</td>
                                <td className="py-4 px-6 leading-relaxed group-hover:text-white transition-colors">{item.desc}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </motion.div>

            </div>
        </div>
    );
}