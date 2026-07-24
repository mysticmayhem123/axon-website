"use client";
import { motion } from "framer-motion";
import Link from "next/link";

import ZoomableImage from "@/components/ZoomableImage";
const spnData = [
    { code: "ASPNDD04", ways: "4 Way", in: "2", out: "2", pack: "6 Nos" },
    { code: "ASPNDD06", ways: "6 Way", in: "2", out: "4", pack: "6 Nos" },
    { code: "ASPNDD08", ways: "8 Way", in: "2", out: "6", pack: "6 Nos" },
    { code: "ASPNDD12", ways: "12 Way", in: "2", out: "10", pack: "4 Nos" },
    { code: "ASPNDD16", ways: "16 Way", in: "2", out: "14", pack: "4 Nos" }
];

const tpnData = [
    { code: "ATPNDD04", ways: "4 Way", in: "8", out: "4+4+4", pack: "1 No" },
    { code: "ATPNDD06", ways: "6 Way", in: "8", out: "6+6+6", pack: "1 No" },
    { code: "ATPNDD08", ways: "8 Way", in: "8", out: "8+8+8", pack: "1 No" },
    { code: "ATPNDD12", ways: "12 Way", in: "8", out: "12+12+12", pack: "1 No" }
];

export default function DbElitePage() {
    return (
        <div className="w-full min-h-screen bg-black py-16 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-xs font-mono text-zinc-500 mb-8 uppercase tracking-widest">
                    <Link href="/products/distribution-boards" className="hover:text-axon-red transition-colors">&larr; Back to Branches</Link>
                </div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12 border-b border-zinc-800 pb-8">
                    <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">Elite+ <span className="text-zinc-500">Distribution Boards.</span></h1>
                    <p className="text-zinc-400 text-sm max-w-2xl">Architectural-grade flush/surface mounted DBs delivering unparalleled safety and a refined finish for high-end applications.</p>
                </motion.div>

                <div className="mb-16 w-full max-w-2xl bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-2xl mx-auto"><ZoomableImage
                    src="/elitedb.jpg"
                    alt="eliteplus"
                    width={800}
                    height={450}
                    className="w-full aspect-video object-contain rounded-sm bg-black"
                />
                </div>

                <div className="mb-12">
                    <h2 className="text-xl font-bold text-white mb-6 border-l-4 border-zinc-500 pl-4">Single Phase Neutral (SPN) DD DBs</h2>
                    <div className="w-full overflow-x-auto bg-zinc-900/50 border border-zinc-800 rounded-sm">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                            <tr className="bg-zinc-900 border-b-2 border-zinc-500 text-xs uppercase tracking-widest text-white">
                                <th className="py-5 px-6">Item Code</th><th className="py-5 px-6">No. of Ways</th><th className="py-5 px-6">Incomer</th><th className="py-5 px-6">Out going</th><th className="py-5 px-6">Std. Pack</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800 text-sm text-zinc-300">
                            {spnData.map((item, i) => (
                                <tr key={i} className="hover:bg-zinc-800/50"><td className="py-4 px-6 font-mono text-axon-red">{item.code}</td><td className="py-4 px-6 font-bold">{item.ways}</td><td className="py-4 px-6">{item.in}</td><td className="py-4 px-6">{item.out}</td><td className="py-4 px-6">{item.pack}</td></tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="mb-12">
                    <h2 className="text-xl font-bold text-white mb-6 border-l-4 border-axon-red pl-4">Three Phase Neutral (TPN) DD DBs</h2>
                    <div className="w-full overflow-x-auto bg-zinc-900/50 border border-zinc-800 rounded-sm">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                            <tr className="bg-zinc-900 border-b-2 border-axon-red text-xs uppercase tracking-widest text-white">
                                <th className="py-5 px-6">Item Code</th><th className="py-5 px-6">No. of Ways</th><th className="py-5 px-6">Incomer</th><th className="py-5 px-6">Out going</th><th className="py-5 px-6">Std. Pack</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800 text-sm text-zinc-300">
                            {tpnData.map((item, i) => (
                                <tr key={i} className="hover:bg-zinc-800/50"><td className="py-4 px-6 font-mono text-white">{item.code}</td><td className="py-4 px-6 font-bold text-axon-red">{item.ways}</td><td className="py-4 px-6">{item.in}</td><td className="py-4 px-6">{item.out}</td><td className="py-4 px-6">{item.pack}</td></tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Footer Controls: Catalog Button & HSN Code */}
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <a
                        href="/db-elite.pdf"
                        download
                        className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-axon-red hover:bg-red-700 text-white font-bold text-base uppercase tracking-wider transition-all duration-300 shadow-[0_0_15px_rgba(211,47,47,0.4)] hover:shadow-[0_0_25px_rgba(211,47,47,0.6)] rounded-sm"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                            <polyline points="7 10 12 15 17 10"></polyline>
                            <line x1="12" y1="15" x2="12" y2="3"></line>
                        </svg>
                        Download Catalog
                    </a>

                    <div className="text-xs font-mono text-zinc-400">
                        <span className="text-white font-bold mr-2">HSN Code:</span> 85371000
                    </div>
                </div>

            </div>
        </div>
    );
}