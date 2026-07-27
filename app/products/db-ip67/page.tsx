"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import ZoomableImage from "@/components/ZoomableImage";

const spnData = [
    { code: "ASPNIP67-06", ways: "6 Way", pack: "1 No" },
    { code: "ASPNIP67-12", ways: "12 Way", pack: "1 No" }
];

export default function DbIp67Page() {
    return (
        <div className="w-full min-h-screen bg-black py-16 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-xs font-mono text-zinc-500 mb-8 uppercase tracking-widest">
                    <Link href="/products/distribution-boards" className="hover:text-axon-red transition-colors">&larr; Back to Branches</Link>
                </div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12 border-b border-zinc-800 pb-8">
                    <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">IP 67 <span className="text-zinc-500">Distribution Boards.</span></h1>
                    <p className="text-zinc-400 text-sm max-w-2xl">Extreme environment enclosures offering complete protection against dust ingress and high-pressure water jets.</p>
                </motion.div>

                <div className="mb-16 w-full max-w-2xl bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-2xl mx-auto">
                    <ZoomableImage
                        src="/new-ip67.png"
                        alt="IP67 DB"
                        width={800}
                        height={450}
                        className="w-full aspect-video object-contain rounded-sm bg-black"
                    />
                </div>
                <div className="mb-12">
                    <h2 className="text-xl font-bold text-white mb-6 border-l-4 border-axon-red pl-4">Single Phase Neutral (SPN) DD DBs</h2>
                    <div className="w-full overflow-x-auto bg-zinc-900/50 border border-zinc-800 rounded-sm">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                            <tr className="bg-zinc-900 border-b-2 border-axon-red text-xs uppercase tracking-widest text-white">
                                <th className="py-5 px-6 w-1/3">Item Code</th><th className="py-5 px-6 w-1/3">No. of Ways</th><th className="py-5 px-6 w-1/3">Std. Pack</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800 text-sm text-zinc-300">
                            {spnData.map((item, i) => (
                                <tr key={i} className="hover:bg-zinc-800/50"><td className="py-4 px-6 font-mono text-axon-red">{item.code}</td><td className="py-4 px-6 font-bold">{item.ways}</td><td className="py-4 px-6">{item.pack}</td></tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="mt-6 flex justify-end text-xs font-mono text-zinc-400"><span className="text-white font-bold mr-2">HSN Code:</span> 85371000</div>
            </div>
        </div>
    );
}