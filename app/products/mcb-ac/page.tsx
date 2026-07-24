"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import ZoomableImage from "@/components/ZoomableImage";

const acMcbData = [
    { type: "Single Pole (SP)", rating: "6 - 63 Amps", code: "AE1PCxx", desc: "SP C-Curve MCB" },
    { type: "Single Pole + Neutral (SPN)", rating: "6 - 63 Amps", code: "AE1PNCxx", desc: "SPN C-Curve MCB" },
    { type: "Double Pole (DP)", rating: "6 - 63 Amps", code: "AE2PCxx", desc: "DP C-Curve MCB" },
    { type: "Three Pole (TP)", rating: "6 - 63 Amps", code: "AE3PCxx", desc: "TP C-Curve MCB" },
    { type: "Three Pole + Neutral (TPN)", rating: "6 - 63 Amps", code: "AE3PNCxx", desc: "TPN C-Curve MCB" },
    { type: "Four Pole (FP)", rating: "6 - 63 Amps", code: "AE4PCxx", desc: "FP C-Curve MCB" }
];

export default function McbAcPage() {
    return (
        <div className="w-full min-h-screen bg-black py-16 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-xs font-mono text-zinc-500 mb-8 uppercase tracking-widest">
                    <Link href="/products/mcb" className="hover:text-axon-red transition-colors">&larr; Back to Branches</Link>
                </div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12 border-b border-zinc-800 pb-8">
                    <div className="inline-block px-3 py-1 mb-4 border border-axon-red text-axon-red font-bold text-xs tracking-[0.2em] uppercase bg-axon-red/10">10kA C-CURVE</div>
                    <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">Standard AC <span className="text-zinc-500">MCB.</span></h1>
                    <p className="text-zinc-400 text-sm max-w-2xl">High-capacity short circuit and overload protection for standard alternating current environments.</p>
                </motion.div>

                {/* Zoomable Image Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                    <div className="w-full bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-2xl relative">
                        <ZoomableImage src="/sp-mcb.png" alt="Single Pole MCB" width={400} height={300} className="w-full aspect-square object-contain bg-black" />
                    </div>
                    <div className="w-full bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-2xl relative">
                        <ZoomableImage src="/spn-mcb.png" alt="Double Pole MCB" width={400} height={300} className="w-full aspect-square object-contain bg-black" />
                    </div>
                    <div className="w-full bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-2xl relative">
                        <ZoomableImage src="/cpn.png" alt="Four Pole MCB" width={400} height={300} className="w-full aspect-square object-contain bg-black" />
                    </div>
                    <div className="w-full bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-2xl relative">
                        <ZoomableImage src="/tp.png" alt="Four Pole MCB" width={400} height={300} className="w-full aspect-square object-contain bg-black" />
                    </div>
                    <div className="w-full bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-2xl relative">
                        <ZoomableImage src="/double.png" alt="Four Pole MCB" width={400} height={300} className="w-full aspect-square object-contain bg-black" />
                    </div>
                    <div className="w-full bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-2xl relative">
                        <ZoomableImage src="/mcb-fp.png" alt="Four Pole MCB" width={400} height={300} className="w-full aspect-square object-contain bg-black" />
                    </div>
                </div>

                {/* Consolidated Table */}
                <div className="mb-12">
                    <h2 className="text-xl font-bold text-white mb-6 border-l-4 border-axon-red pl-4">AC Miniature Circuit Breakers (Available 6A to 63A)</h2>
                    <div className="w-full overflow-x-auto bg-zinc-900/50 border border-zinc-800 rounded-sm">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                            <tr className="bg-zinc-900 border-b-2 border-axon-red text-xs uppercase tracking-widest text-white">
                                <th className="py-5 px-6">Configuration</th>
                                <th className="py-5 px-6">Rating Range</th>
                                <th className="py-5 px-6">Base Item Code</th>
                                <th className="py-5 px-6">Description</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800 text-sm text-zinc-300">
                            {acMcbData.map((item, i) => (
                                <tr key={i} className="hover:bg-zinc-800/50">
                                    <td className="py-4 px-6 font-bold">{item.type}</td>
                                    <td className="py-4 px-6 text-axon-red font-bold">{item.rating}</td>
                                    <td className="py-4 px-6 font-mono text-zinc-400">{item.code}</td>
                                    <td className="py-4 px-6">{item.desc}</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Footer Controls: Catalog Button & HSN Code */}
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <a
                        href="/mcb-efort.pdf"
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
                        <span className="text-white font-bold mr-2">HSN Code:</span> 85362030
                    </div>
                </div>

            </div>
        </div>
    );
}