"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function McbJunction() {
    return (
        <div className="w-full min-h-screen bg-black py-16 px-6 flex items-center justify-center">
            <div className="max-w-7xl mx-auto w-full">

                <div className="text-xs font-mono text-zinc-500 mb-12 uppercase tracking-widest absolute top-32">
                    <Link href="/" className="hover:text-axon-red transition-colors">Home</Link>
                    <span className="mx-2">/</span>
                    <span className="text-white">Products</span>
                    <span className="mx-2">/</span>
                    <span className="text-axon-red">MCB Series</span>
                </div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-4">
                        Miniature Circuit <span className="text-axon-red">Breakers.</span>
                    </h1>
                    <p className="text-zinc-400 max-w-2xl mx-auto">
                        Select a protection category below to explore our AC standard, specialized DC, and next-generation Smart WiFi circuit breakers.
                    </p>
                </motion.div>

                {/* 3-Branch Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* AC MCB Card */}
                    <Link href="/products/mcb-ac">
                        <motion.div whileHover={{ scale: 1.02 }} className="w-full h-[380px] bg-zinc-900 border border-zinc-800 hover:border-axon-red rounded-sm p-6 flex flex-col justify-between relative overflow-hidden group transition-all cursor-pointer shadow-xl">
                            {/* Image Container */}
                            <div className="relative w-full h-48 mb-4">
                                <Image
                                    src="/spn-mcb.png"
                                    alt="AC MCB"
                                    fill
                                    className="object-contain opacity-80 group-hover:opacity-100 transition-all duration-500 z-0"
                                />
                            </div>
                            {/* Text Container */}
                            <div className="relative z-10 w-full text-left">
                                <h2 className="text-2xl font-bold text-white mb-1 group-hover:text-axon-red transition-colors">AC MCB &rarr;</h2>
                                <p className="text-zinc-400 text-xs md:text-sm">C-Curve 10kA protection for standard alternating current grids (SP to FP).</p>
                            </div>
                        </motion.div>
                    </Link>

                    {/* DC MCB Card */}
                    <Link href="/products/mcb-dc">
                        <motion.div whileHover={{ scale: 1.02 }} className="w-full h-[380px] bg-zinc-900 border border-zinc-800 hover:border-axon-red rounded-sm p-6 flex flex-col justify-between relative overflow-hidden group transition-all cursor-pointer shadow-xl">
                            {/* Image Container */}
                            <div className="relative w-full h-48 mb-4">
                                <Image
                                    src="/sp-mcb.png"
                                    alt="DC MCB"
                                    fill
                                    className="object-contain opacity-80 group-hover:opacity-100 transition-all duration-500 z-0"
                                />
                            </div>
                            {/* Text Container */}
                            <div className="relative z-10 w-full text-left">
                                <h2 className="text-2xl font-bold text-white mb-1 group-hover:text-axon-red transition-colors">DC MCB &rarr;</h2>
                                <p className="text-zinc-400 text-xs md:text-sm">Specialized 220V direct current interruption for solar and battery storage.</p>
                            </div>
                        </motion.div>
                    </Link>

                    {/* WiFi MCB Card */}
                    <Link href="/products/mcb-wifi">
                        <motion.div whileHover={{ scale: 1.02 }} className="w-full h-[380px] bg-zinc-900 border border-zinc-800 hover:border-axon-red rounded-sm p-6 flex flex-col justify-between relative overflow-hidden group transition-all cursor-pointer shadow-xl">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-axon-red/5 rounded-bl-full group-hover:bg-axon-red/20 transition-colors duration-500 pointer-events-none"></div>

                            {/* Image Container */}
                            <div className="relative w-full h-48 mb-4 z-10">
                                <Image
                                    src="/wifi-mcb-without.png"
                                    alt="WiFi MCB"
                                    fill
                                    className="object-contain opacity-80 group-hover:opacity-100 transition-all duration-500"
                                />
                            </div>

                            {/* Text Container */}
                            <div className="relative z-20 w-full text-left">
                                <h2 className="text-2xl font-bold text-white mb-1 group-hover:text-axon-red transition-colors">WiFi MCB &rarr;</h2>
                                <p className="text-zinc-400 text-xs md:text-sm">E-Fort smart breakers with remote wireless switching and monitoring logic.</p>
                            </div>
                        </motion.div>
                    </Link>

                </div>
            </div>
        </div>
    );
}