"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

// Data Extracted from Image
const analogRelay = [
    { product: "VOLTAGE MONITORING RELAY ANALOGUE", code: "ARA-VMR 31N", desc: "3 Phase Analogue VMR, 1C/O 8A, 3*380V/220V, (3P4W), OV, UV, Asymmetry, Phase sequence" }
];

const digitalRelay = [
    { product: "VOLTAGE MONITORING RELAY DIGITAL", code: "ARD-VMR 31N", desc: "3 Phase Digital VMR, 2C/O 8A, 125-300V AC, (3P4W) with backlight, OV, UV Asymmetry, Phase Sequence" }
];

export default function RelaysPage() {
    return (
        <div className="w-full min-h-screen bg-black py-16 px-6">
            <div className="max-w-7xl mx-auto">

                {/* Breadcrumbs */}
                <div className="text-xs font-mono text-zinc-500 mb-8 uppercase tracking-widest">
                    <Link href="/products/relay-timers" className="hover:text-axon-red transition-colors">&larr; Back to Branches</Link>
                </div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-12 border-b border-zinc-800 pb-8">
                    <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">Voltage Monitoring <span className="text-zinc-500">Relays.</span></h1>
                    <p className="text-zinc-400 text-sm max-w-2xl">Phase monitoring solutions available in robust analogue configurations or precision backlit digital architecture.</p>
                </motion.div>

                {/* Dual Image Media Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    {/* Analogue Image */}
                    <div className="w-full bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-2xl relative group overflow-hidden">
                        <div className="absolute top-5 left-5 z-10 bg-black/80 backdrop-blur-md px-3 py-1 border border-zinc-500 text-xs font-bold text-zinc-300 rounded-sm uppercase tracking-wider">
                            Analogue Series
                        </div>
                        <Image
                            src="/an_relay3d.png"
                            alt="Analogue Relay"
                            width={600}
                            height={350}
                            className="w-full aspect-video object-contain rounded-sm bg-black hover:scale-110 transition-transform duration-500 cursor-zoom-in"
                            priority
                        />
                    </div>

                    {/* Digital Image */}
                    <div className="w-full bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-2xl relative group overflow-hidden">
                        <div className="absolute top-5 left-5 z-10 bg-black/80 backdrop-blur-md px-3 py-1 border border-axon-red text-xs font-bold text-axon-red rounded-sm uppercase tracking-wider">
                            Digital Series
                        </div>
                        <Image
                            src="/digi_relay3d.png"
                            alt="Digital Relay"
                            width={600}
                            height={350}
                            className="w-full aspect-video object-contain rounded-sm bg-black hover:scale-110 transition-transform duration-500 cursor-zoom-in"
                            priority
                        />
                    </div>
                </div>

                {/* Features & Dual Download Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                    className="w-full bg-zinc-900/50 border border-zinc-800 p-8 rounded-sm mb-16 flex flex-col xl:flex-row items-center justify-between gap-8"
                >
                    <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-3">Comprehensive Phase Monitoring</h3>
                        <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                            Protect your three-phase equipment with our industrial-grade voltage monitoring relays. Available in robust analogue or backlit digital formats to suit your specific panel requirements.
                        </p>
                        <div className="flex flex-wrap gap-6">
                            <span className="flex items-center gap-2 text-xs text-zinc-300"><span className="w-1.5 h-1.5 bg-axon-red rounded-full"></span> OV & UV Protection</span>
                            <span className="flex items-center gap-2 text-xs text-zinc-300"><span className="w-1.5 h-1.5 bg-axon-red rounded-full"></span> Phase Asymmetry</span>
                            <span className="flex items-center gap-2 text-xs text-zinc-300"><span className="w-1.5 h-1.5 bg-axon-red rounded-full"></span> Phase Sequence</span>
                        </div>
                    </div>

                    {/* Dual Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full xl:w-auto">
                        <a
                            href="/relay-analog-brochure.pdf"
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
                            href="/relay-digital-brochure.pdf"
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

                {/* ANALOG TABLE */}
                <div className="mb-12">
                    <h2 className="text-xl font-bold text-white mb-6 border-l-4 border-zinc-500 pl-4">Analogue Option</h2>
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
                            {analogRelay.map((item, i) => (
                                <tr key={i} className="hover:bg-zinc-800/50"><td className="py-4 px-6 font-bold">{item.product}</td><td className="py-4 px-6 text-zinc-400 font-mono">{item.code}</td><td className="py-4 px-6">{item.desc}</td></tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* DIGITAL TABLE */}
                <div className="mb-12">
                    <h2 className="text-xl font-bold text-white mb-6 border-l-4 border-axon-red pl-4">Digital Option</h2>
                    <div className="w-full overflow-x-auto bg-zinc-900/50 border border-zinc-800 rounded-sm">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                            <tr className="bg-zinc-900 border-b-2 border-axon-red text-xs uppercase tracking-widest text-white">
                                <th className="py-5 px-6 w-1/4">Product</th>
                                <th className="py-5 px-6 w-1/4">Item Code</th>
                                <th className="py-5 px-6 w-1/2">Description</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800 text-sm text-zinc-300">
                            {digitalRelay.map((item, i) => (
                                <tr key={i} className="hover:bg-zinc-800/50"><td className="py-4 px-6 font-bold text-axon-red">{item.product}</td><td className="py-4 px-6 text-white font-mono">{item.code}</td><td className="py-4 px-6">{item.desc}</td></tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* HSN */}
                <div className="mt-6 flex justify-end text-xs font-mono text-zinc-400"><span className="text-white font-bold mr-2">HSN Code:</span> 85364900</div>
            </div>
        </div>
    );
}