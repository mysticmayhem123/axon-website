"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const mcbEnclosures = [
    { code: "AENCL2P", ways: "2 Way" },
    { code: "AENCL4P", ways: "4 Way" }
];

const acPlugDBs = [
    { code: "ASPNAC20A", desc: "DB 20A SPN PLUG WITH SOCKET" },
    { code: "ATPNAC30A", desc: "DB 30A TPN PLUG WITH SOCKET" }
];

const metalCladPlugs = [
    { code: "ASPNMP20", model: "20A SPN METAL CLAD PLUG" },
    { code: "ASPNMS20", model: "20A SPN METAL CLAD SOCKET" },
    { code: "ATPNMP30", model: "30A TPN METAL CLAD PLUG" },
    { code: "ATPNMS30", model: "30A TPN METAL CLAD SOCKET" }
];

export default function DbAccessoriesPage() {
    return (
        <div className="w-full min-h-screen bg-black py-16 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-xs font-mono text-zinc-500 mb-8 uppercase tracking-widest">
                    <Link href="/products/distribution-boards" className="hover:text-axon-red transition-colors">&larr; Back to Branches</Link>
                </div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12 border-b border-zinc-800 pb-8">
                    <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">DB and Metal Clad Plug <span className="text-zinc-500">& Sockets.</span></h1>
                    <p className="text-zinc-400 text-sm max-w-2xl">Compact MCB housing units and heavy-duty AC metal clad plug/socket combinations for localized power isolation.</p>
                </motion.div>

                {/* 3-Image Grid for visual balance - FIXED CROPPING */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                    {/* Container 1 */}
                    <div className="w-full aspect-square md:aspect-[4/5] bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-xl flex items-center justify-center">
                        <Image src="/enclosure.png" alt="MCB Enclosure" width={400} height={300} className="w-full h-full object-contain rounded-sm" />
                    </div>

                    {/* Container 2 */}
                    <div className="w-full aspect-square md:aspect-[4/5] bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-xl flex items-center justify-center">
                        <Image src="/plug-and-socket.png" alt="AC Plug DB" width={400} height={300} className="w-full h-full object-contain rounded-sm" />
                    </div>

                    {/* Container 3 */}
                    <div className="w-full aspect-square md:aspect-[4/5] bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-xl flex items-center justify-center">
                        <Image src="/plug.png" alt="Metal Clad Plug" width={400} height={300} className="w-full h-full object-contain rounded-sm" />
                    </div>
                </div>

                {/* MCB ENCLOSURES */}
                <div className="mb-12">
                    <h2 className="text-xl font-bold text-white mb-6 border-l-4 border-zinc-500 pl-4">MCB Enclosures</h2>
                    <div className="w-full overflow-x-auto bg-zinc-900/50 border border-zinc-800 rounded-sm">
                        <table className="w-full text-left border-collapse min-w-[600px]">
                            <thead><tr className="bg-zinc-900 border-b-2 border-zinc-500 text-xs uppercase text-white"><th className="py-5 px-6 w-1/2">Item Code</th><th className="py-5 px-6 w-1/2">No. of Ways</th></tr></thead>
                            <tbody className="divide-y divide-zinc-800 text-sm text-zinc-300">
                            {mcbEnclosures.map((item, i) => (<tr key={i} className="hover:bg-zinc-800/50"><td className="py-4 px-6 font-mono text-axon-red">{item.code}</td><td className="py-4 px-6 font-bold">{item.ways}</td></tr>))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* AC PLUG DBs */}
                <div className="mb-12">
                    <h2 className="text-xl font-bold text-white mb-6 border-l-4 border-axon-red pl-4">AC Plug With Socket DBs</h2>
                    <div className="w-full overflow-x-auto bg-zinc-900/50 border border-zinc-800 rounded-sm">
                        <table className="w-full text-left border-collapse min-w-[600px]">
                            <thead><tr className="bg-zinc-900 border-b-2 border-axon-red text-xs uppercase text-white"><th className="py-5 px-6 w-1/3">Item Code</th><th className="py-5 px-6 w-2/3">Description</th></tr></thead>
                            <tbody className="divide-y divide-zinc-800 text-sm text-zinc-300">
                            {acPlugDBs.map((item, i) => (<tr key={i} className="hover:bg-zinc-800/50"><td className="py-4 px-6 font-mono text-white">{item.code}</td><td className="py-4 px-6">{item.desc}</td></tr>))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* PLUG WITH SOCKET */}
                <div className="mb-12">
                    <h2 className="text-xl font-bold text-white mb-6 border-l-4 border-zinc-500 pl-4">Plug With Socket (Metal Clad)</h2>
                    <div className="w-full overflow-x-auto bg-zinc-900/50 border border-zinc-800 rounded-sm">
                        <table className="w-full text-left border-collapse min-w-[600px]">
                            <thead><tr className="bg-zinc-900 border-b-2 border-zinc-500 text-xs uppercase text-white"><th className="py-5 px-6 w-1/3">Item Code</th><th className="py-5 px-6 w-2/3">Model</th></tr></thead>
                            <tbody className="divide-y divide-zinc-800 text-sm text-zinc-300">
                            {metalCladPlugs.map((item, i) => (<tr key={i} className="hover:bg-zinc-800/50"><td className="py-4 px-6 font-mono text-axon-red">{item.code}</td><td className="py-4 px-6">{item.model}</td></tr>))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="mt-6 flex justify-end text-xs font-mono text-zinc-400"><span className="text-white font-bold mr-2">HSN Code:</span> 85371000</div>
            </div>
        </div>
    );
}