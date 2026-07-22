"use client";
import { motion } from "framer-motion";
import Link from "next/link";

// Product Data Array
const tableData = [
    { code: "AX2-125FS/L/4P/B or T 63A", rating: "63", desc: "Automatic Transfer Switch 4Pole Motorized Incoming Bottom or Top" },
    { code: "AX2-125FS/L/4P/B or T 100A", rating: "100", desc: "Automatic Transfer Switch 4Pole Motorized Incoming Bottom or Top" },
    { code: "AX2-125FS/L/4P/B or T 125A", rating: "125", desc: "Automatic Transfer Switch 4Pole Motorized Incoming Bottom or Top" },
    { code: "AX2-160FS/L/4P/B or T 160A", rating: "160", desc: "Automatic Transfer Switch 4Pole Motorized Incoming Bottom or Top" },
    { code: "AX2-250FS/L/4P/B or T 200A", rating: "200", desc: "Automatic Transfer Switch 4Pole Motorized Incoming Bottom or Top" },
    { code: "AX2-250FS/L/4P/B or T 250A", rating: "250", desc: "Automatic Transfer Switch 4Pole Motorized Incoming Bottom or Top" },
    { code: "AX2-630FS/L/4P/B or T 315A", rating: "315", desc: "Automatic Transfer Switch 4Pole Motorized Incoming Bottom or Top" },
    { code: "AX2-630FS/L/4P/B or T 400A", rating: "400", desc: "Automatic Transfer Switch 4Pole Motorized Incoming Bottom or Top" },
    { code: "AX2-630FS/L/4P/B or T 630A", rating: "630", desc: "Automatic Transfer Switch 4Pole Motorized Incoming Bottom or Top" },
    { code: "AX2-1000FS/L/4P/B or T 800A", rating: "800", desc: "Automatic Transfer Switch 4Pole Motorized Incoming Bottom or Top" },
    { code: "AX2-1000FS/L/4P/B or T 1000A", rating: "1000", desc: "Automatic Transfer Switch 4Pole Motorized Incoming Bottom or Top" },
    { code: "AX2-1250FS/L/4P/B or T 1250A", rating: "1250", desc: "Automatic Transfer Switch 4Pole Motorized Incoming Bottom or Top" },
    { code: "AX2-1600FS/L/4P/B or T 1600A", rating: "1600", desc: "Automatic Transfer Switch 4Pole Motorized Incoming Bottom or Top" },
    { code: "AX2-2000L/4P/", rating: "2000 & ABOVE", desc: "Automatic Transfer Switch 4 Pole Motorized both incoming Top and Bottom 2000A and above" },
    { code: "ATS Programmer", rating: "-", desc: "Programmer along with 2m cable" },
];

export default function AtsInbuiltPage() {
    return (
        <div className="w-full min-h-screen bg-black py-16 px-6">
            <div className="max-w-7xl mx-auto">

                {/* Breadcrumbs */}
                <div className="text-xs font-mono text-zinc-500 mb-8 uppercase tracking-widest">
                    <Link href="/" className="hover:text-axon-red transition-colors">Home</Link>
                    <span className="mx-2">/</span>
                    <span className="text-white">Products</span>
                    <span className="mx-2">/</span>
                    <span className="text-axon-red">Automatic Transfer Switch </span>
                </div>

                {/* Page Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mb-12 border-b border-zinc-800 pb-8"
                >
                    <div className="inline-block px-3 py-1 mb-4 border border-axon-red text-axon-red font-bold text-xs tracking-[0.2em] uppercase bg-axon-red/10">
                        AX2 - 4 POLE - MOTORISED
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
                        Automatic Transfer Switch <br />
                        <span className="text-zinc-500"></span>
                    </h1>
                    <p className="text-zinc-400 text-sm md:text-base max-w-2xl leading-relaxed">
                        Engineered for seamless power transition. Review the technical specifications and operational ratings for our complete AX2 motorized series below.
                    </p>
                </motion.div>

                {/* Product Images Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
                >
                    <div className="w-full bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-2xl relative group">
                        <div className="absolute top-5 left-5 z-10 bg-black/80 backdrop-blur-md px-3 py-1 border border-zinc-500 text-xs font-bold text-zinc-300 rounded-sm uppercase tracking-wider">
                            Front View
                        </div>
                        {/* Standard HTML Image - Requires renaming file to ats-front.jpg */}
                        <img
                            src="/ats-front.jpg"
                            alt="ATS Front View"
                            className="w-full aspect-video object-cover rounded-sm bg-black"
                        />
                    </div>

                    <div className="w-full bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-2xl relative group">
                        <div className="absolute top-5 left-5 z-10 bg-black/80 backdrop-blur-md px-3 py-1 border border-axon-red text-xs font-bold text-axon-red rounded-sm uppercase tracking-wider">
                            Internal Mechanics
                        </div>
                        {/* Standard HTML Image - Requires renaming file to ats-internal.jpg */}
                        <img
                            src="/ats-internal.jpg"
                            alt="ATS Internal Mechanics"
                            className="w-full aspect-video object-cover rounded-sm bg-black"
                        />
                    </div>
                </motion.div>

                {/* Media & Resources Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center"
                >
                    {/* Video Player */}
                    <div className="w-full bg-zinc-900 border border-zinc-800 p-2 rounded-sm shadow-2xl relative group">
                        <video
                            controls
                            className="w-full aspect-video object-cover rounded-sm bg-black"
                            poster="/axon-logo.png"
                        >
                            <source src="/ats-video.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>

                    {/* Download & Feature Highlight */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-white">Intelligent Power Routing</h3>
                        <p className="text-zinc-400 text-sm leading-relaxed">
                            The AX2 Motorized series features an intelligent inbuilt controller designed to handle extreme operational loads. Watch the hardware in action to see our high-frequency switching mechanism, or download the technical brochure for detailed dimensional metrics and wiring schematics.
                        </p>

                        <ul className="space-y-3 mb-8">
                            <li className="flex items-center gap-3 text-sm text-zinc-300">
                                <span className="w-1.5 h-1.5 bg-axon-red rounded-full"></span>
                                OV, UV, OC, OF, UF Protection Standards
                            </li>
                            <li className="flex items-center gap-3 text-sm text-zinc-300">
                                <span className="w-1.5 h-1.5 bg-axon-red rounded-full"></span>
                                Auto, Manual & Remote Operating Modes
                            </li>
                            <li className="flex items-center gap-3 text-sm text-zinc-300">
                                <span className="w-1.5 h-1.5 bg-axon-red rounded-full"></span>
                                Standard Compliance: IEC 60947-6-1
                            </li>
                        </ul>

                        {/* Glowing Download Button */}
                        <a
                            href="/ax2-brochure.pdf"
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
                    transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
                    className="w-full overflow-x-auto bg-zinc-900/50 border border-zinc-800 rounded-sm shadow-2xl"
                >
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                        <tr className="bg-zinc-900 border-b-2 border-axon-red text-xs uppercase tracking-widest text-white font-bold">
                            <th className="py-5 px-6 w-1/3">Item Code</th>
                            <th className="py-5 px-6 w-1/6">Rating (A)</th>
                            <th className="py-5 px-6 w-1/2">Description</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800 text-sm text-zinc-300">
                        {tableData.map((item) => (
                            <tr
                                key={item.code}
                                className="hover:bg-zinc-800/50 transition-colors group"
                            >
                                <td className="py-4 px-6 font-mono text-xs font-semibold group-hover:text-white transition-colors">{item.code}</td>
                                <td className="py-4 px-6 font-bold text-axon-red">{item.rating}</td>
                                <td className="py-4 px-6 leading-relaxed group-hover:text-white transition-colors">{item.desc}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </motion.div>

                {/* HSN Code Footer */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="mt-6 flex justify-end"
                >

                </motion.div>

            </div>
        </div>
    );
}