"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import ZoomableImage from "@/components/ZoomableImage";

// These three variants are specific, so we list them out rather than consolidating
const wifiMcbData = [
    { code: "E-FORT WIFI -2P-16", rating: "16A", desc: "2 POLE WIFI MCB 16A" },
    { code: "E-FORT WIFI-2P-32", rating: "32A", desc: "2 POLE WIFI MCB 32A" },
    { code: "E-FORT WIFI-4P-63", rating: "63A", desc: "4 POLE WIFI MCB 63A" }
];

export default function McbWifiPage() {
    return (
        <div className="w-full min-h-screen bg-black py-16 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-xs font-mono text-zinc-500 mb-8 uppercase tracking-widest">
                    <Link href="/products/mcb" className="hover:text-axon-red transition-colors">&larr; Back to Branches</Link>
                </div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12 border-b border-zinc-800 pb-8">
                    <div className="inline-block px-3 py-1 mb-4 border border-axon-red text-axon-red font-bold text-xs tracking-[0.2em] uppercase bg-axon-red/10">SMART AUTOMATION</div>
                    <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">E-Fort WiFi <span className="text-zinc-500">MCB.</span></h1>
                    <p className="text-zinc-400 text-sm max-w-2xl">Integrate your electrical panels into the IoT ecosystem. Control, monitor, and automate load switching directly from your smartphone.</p>
                </motion.div>

                {/* Video & Image Split Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center">

                    {/* Left: Video Demonstration */}
                    <div className="w-full bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-2xl">
                        <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            controls
                            className="w-full aspect-video object-cover rounded-sm bg-black"
                            poster="/axon-logo.png"
                        >
                            <source src="/wifimcb.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                </div>

                {/* Feature Banner */}
                <div className="w-full bg-zinc-900/50 border border-zinc-800 p-8 rounded-sm mb-12 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-3">Wireless Panel Intelligence</h3>
                        <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                            The E-Fort series bridges the gap between traditional safety and modern convenience, allowing facility managers to remotely energize or isolate specific zones.
                        </p>
                        <div className="flex flex-wrap gap-6">
                            <span className="flex items-center gap-2 text-xs text-zinc-300"><span className="w-1.5 h-1.5 bg-axon-red rounded-full"></span> App-Controlled Switching</span>
                            <span className="flex items-center gap-2 text-xs text-zinc-300"><span className="w-1.5 h-1.5 bg-axon-red rounded-full"></span> Real-time Status Monitoring</span>
                            <span className="flex items-center gap-2 text-xs text-zinc-300"><span className="w-1.5 h-1.5 bg-axon-red rounded-full"></span> Fits Standard DIN Rails</span>
                        </div>
                    </div>
                    <a href="/wifimcb.pdf" download className="shrink-0 inline-flex items-center gap-3 px-8 py-4 bg-axon-red hover:bg-red-700 text-white font-bold text-sm uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(211,47,47,0.4)] rounded-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                        Smart Brochure
                    </a>
                </div>

                {/* Table */}
                <div className="mb-12">
                    <div className="w-full overflow-x-auto bg-zinc-900/50 border border-zinc-800 rounded-sm">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                            <tr className="bg-zinc-900 border-b-2 border-axon-red text-xs uppercase tracking-widest text-white">
                                <th className="py-5 px-6">Item Code</th>
                                <th className="py-5 px-6">Rating</th>
                                <th className="py-5 px-6">Description</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800 text-sm text-zinc-300">
                            {wifiMcbData.map((item, i) => (
                                <tr key={i} className="hover:bg-zinc-800/50">
                                    <td className="py-4 px-6 font-mono text-axon-red">{item.code}</td>
                                    <td className="py-4 px-6 font-bold text-white">{item.rating}</td>
                                    <td className="py-4 px-6">{item.desc}</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="mt-6 flex justify-end text-xs font-mono text-zinc-400"><span className="text-white font-bold mr-2">HSN Code:</span> 85362090</div>
            </div>
        </div>
    );
}