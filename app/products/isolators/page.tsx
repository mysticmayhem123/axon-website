"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import ZoomableImage from "@/components/ZoomableImage";

// Data Extracted from Catalog
const doublePoleData = [
    { rating: "40A", code: "AE2PI040", desc: "Double Pole Isolator" },
    { rating: "63A", code: "AE2PI063", desc: "Double Pole Isolator" },
    { rating: "100A", code: "AE2PI100", desc: "Double Pole Isolator" }
];

const threePoleData = [
    { rating: "40A", code: "AE3PI040", desc: "Three Pole Isolator" },
    { rating: "63A", code: "AE3PI063", desc: "Three Pole Isolator" },
    { rating: "100A", code: "AE3PI100", desc: "Three Pole Isolator" }
];

const fourPoleData = [
    { rating: "40A", code: "AE4PI040", desc: "Four Pole Isolator" },
    { rating: "63A", code: "AE4PI063", desc: "Four Pole Isolator" },
    { rating: "100A", code: "AE4PI100", desc: "Four Pole Isolator" }
];

export default function IsolatorsPage() {
    return (
        <div className="w-full min-h-screen bg-black py-16 px-6">
            <div className="max-w-7xl mx-auto">

                {/* Breadcrumbs */}
                <div className="text-xs font-mono text-zinc-500 mb-8 uppercase tracking-widest">
                    <Link href="/" className="hover:text-axon-red transition-colors">Home</Link>
                    <span className="mx-2">/</span>
                    <span className="text-white">Products</span>
                    <span className="mx-2">/</span>
                    <span className="text-axon-red">Isolators</span>
                </div>

                {/* Page Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mb-12 border-b border-zinc-800 pb-8"
                >
                    <div className="inline-block px-3 py-1 mb-4 border border-axon-red text-axon-red font-bold text-xs tracking-[0.2em] uppercase bg-axon-red/10">
                        CIRCUIT ISOLATION
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
                        Isolators <br />
                    </h1>
                    <p className="text-zinc-400 text-sm md:text-base max-w-2xl leading-relaxed">
                        Robust main switches designed for total circuit isolation. Ensuring complete de-energization of electrical circuits for safe maintenance and system servicing.
                    </p>
                </motion.div>

                {/* Dual Image Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8"
                >
                    <div className="w-full bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-2xl relative group">
                        <div className="absolute top-5 left-5 z-10 bg-black/80 backdrop-blur-md px-3 py-1 border border-zinc-500 text-xs font-bold text-zinc-300 rounded-sm uppercase tracking-wider">
                            Double Pole
                        </div>
                        {/* Changed object-cover to object-contain */}
                        <ZoomableImage src="/iso-dp.png" alt="Double Pole Isolator" className="w-full aspect-video object-contain rounded-sm bg-black" />
                    </div>

                    <div className="w-full bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-2xl relative group">
                        <div className="absolute top-5 left-5 z-10 bg-black/80 backdrop-blur-md px-3 py-1 border border-axon-red text-xs font-bold text-axon-red rounded-sm uppercase tracking-wider">
                            Four Pole
                        </div>
                        {/* Changed object-cover to object-contain */}
                        <ZoomableImage src="/iso-new.png" alt="Four Pole Isolator" className="w-full aspect-video object-contain rounded-sm bg-black" />
                    </div>
                </motion.div>

                {/* Features & Download */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                    className="w-full bg-zinc-900/50 border border-zinc-800 p-8 rounded-sm mb-16 flex flex-col md:flex-row items-center justify-between gap-8"
                >
                    <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-3">Absolute Disconnection Logic</h3>
                        <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                            Engineered with positive contact indication, these isolators handle ratings from 40A to 100A across multiple pole configurations to meet rigorous industrial safety standards.
                        </p>
                        <div className="flex flex-wrap gap-6">
                            <span className="flex items-center gap-2 text-xs text-zinc-300"><span className="w-1.5 h-1.5 bg-axon-red rounded-full"></span> 40A to 100A Capacity</span>
                            <span className="flex items-center gap-2 text-xs text-zinc-300"><span className="w-1.5 h-1.5 bg-axon-red rounded-full"></span> DP, 3P & 4P Variants</span>
                            <span className="flex items-center gap-2 text-xs text-zinc-300"><span className="w-1.5 h-1.5 bg-axon-red rounded-full"></span> Secure Load Breaking</span>
                        </div>
                    </div>

                    <a
                        href="/Isolator-catalog.pdf"
                        download
                        className="shrink-0 inline-flex items-center gap-3 px-8 py-4 bg-axon-red hover:bg-red-700 text-white font-bold text-sm uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(211,47,47,0.4)] hover:shadow-[0_0_30px_rgba(211,47,47,0.6)] rounded-sm"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                            <polyline points="7 10 12 15 17 10"></polyline>
                            <line x1="12" y1="15" x2="12" y2="3"></line>
                        </svg>
                        Download Brochure
                    </a>
                </motion.div>

                {/* Double Pole Table */}
                <div className="mb-12">
                    <h2 className="text-xl font-bold text-white mb-6 border-l-4 border-zinc-500 pl-4">Double Pole Series</h2>
                    <div className="w-full overflow-x-auto bg-zinc-900/50 border border-zinc-800 rounded-sm">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                            <tr className="bg-zinc-900 border-b-2 border-zinc-500 text-xs uppercase tracking-widest text-white">
                                <th className="py-5 px-6 w-1/4">Rating (A)</th>
                                <th className="py-5 px-6 w-1/4">Item Code</th>
                                <th className="py-5 px-6 w-1/2">Description</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800 text-sm text-zinc-300">
                            {doublePoleData.map((item) => (
                                <tr key={item.code} className="hover:bg-zinc-800/50 transition-colors group">
                                    <td className="py-4 px-6 font-bold">{item.rating}</td>
                                    <td className="py-4 px-6 text-zinc-400 font-mono group-hover:text-white transition-colors">{item.code}</td>
                                    <td className="py-4 px-6 group-hover:text-white transition-colors">{item.desc}</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Three Pole Table */}
                <div className="mb-12">
                    <h2 className="text-xl font-bold text-white mb-6 border-l-4 border-zinc-500 pl-4">Three Pole Series</h2>
                    <div className="w-full overflow-x-auto bg-zinc-900/50 border border-zinc-800 rounded-sm">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                            <tr className="bg-zinc-900 border-b-2 border-zinc-500 text-xs uppercase tracking-widest text-white">
                                <th className="py-5 px-6 w-1/4">Rating (A)</th>
                                <th className="py-5 px-6 w-1/4">Item Code</th>
                                <th className="py-5 px-6 w-1/2">Description</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800 text-sm text-zinc-300">
                            {threePoleData.map((item) => (
                                <tr key={item.code} className="hover:bg-zinc-800/50 transition-colors group">
                                    <td className="py-4 px-6 font-bold">{item.rating}</td>
                                    <td className="py-4 px-6 text-zinc-400 font-mono group-hover:text-white transition-colors">{item.code}</td>
                                    <td className="py-4 px-6 group-hover:text-white transition-colors">{item.desc}</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Four Pole Table */}
                <div className="mb-12">
                    <h2 className="text-xl font-bold text-white mb-6 border-l-4 border-axon-red pl-4">Four Pole Series</h2>
                    <div className="w-full overflow-x-auto bg-zinc-900/50 border border-zinc-800 rounded-sm">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                            <tr className="bg-zinc-900 border-b-2 border-axon-red text-xs uppercase tracking-widest text-white">
                                <th className="py-5 px-6 w-1/4">Rating (A)</th>
                                <th className="py-5 px-6 w-1/4">Item Code</th>
                                <th className="py-5 px-6 w-1/2">Description</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800 text-sm text-zinc-300">
                            {fourPoleData.map((item) => (
                                <tr key={item.code} className="hover:bg-zinc-800/50 transition-colors group">
                                    <td className="py-4 px-6 font-bold text-axon-red">{item.rating}</td>
                                    <td className="py-4 px-6 text-white font-mono">{item.code}</td>
                                    <td className="py-4 px-6 group-hover:text-white transition-colors">{item.desc}</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* HSN Code */}
                <div className="mt-6 flex justify-end">
                    <div className="px-4 py-2 bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-400 flex items-center gap-2 rounded-sm">
                        <span className="text-white font-bold">HSN Code:</span> 85365010
                    </div>
                </div>

            </div>
        </div>
    );
}