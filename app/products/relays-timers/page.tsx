"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function RelayTimersJunction() {
    return (
        <div className="w-full min-h-screen bg-black py-16 px-6 flex items-center justify-center">
            <div className="max-w-7xl mx-auto w-full">

                {/* Breadcrumbs */}
                <div className="text-xs font-mono text-zinc-500 mb-12 uppercase tracking-widest absolute top-32">
                    <Link href="/" className="hover:text-axon-red transition-colors">Home</Link>
                    <span className="mx-2">/</span>
                    <span className="text-white">Products</span>
                    <span className="mx-2">/</span>
                    <span className="text-axon-red">Control Branch</span>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-4">
                        Select Your <span className="text-axon-red">Control Logic.</span>
                    </h1>
                    <p className="text-zinc-400 max-w-2xl mx-auto">
                        Branch into our specialized industrial command suites. Choose below to explore our Analog and Digital lineups for Relays and Timers.
                    </p>
                </motion.div>

                {/* The Two Branches */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Branch 1: Relays */}
                    <Link href="/products/relays">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="w-full h-80 bg-zinc-900 border border-zinc-800 hover:border-axon-red rounded-sm p-10 flex flex-col justify-end relative overflow-hidden group transition-all duration-300 shadow-2xl cursor-pointer"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-axon-red/5 rounded-bl-full group-hover:bg-axon-red/20 transition-colors duration-500"></div>
                            <h2 className="text-3xl font-bold text-white mb-2 group-hover:text-axon-red transition-colors"> Relays &rarr;</h2>
                            <p className="text-zinc-400 text-sm">Explore Analog & Digital 3-Phase Monitoring Relays.</p>
                        </motion.div>
                    </Link>

                    {/* Branch 2: Timers */}
                    <Link href="/products/timers">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="w-full h-80 bg-zinc-900 border border-zinc-800 hover:border-axon-red rounded-sm p-10 flex flex-col justify-end relative overflow-hidden group transition-all duration-300 shadow-2xl cursor-pointer"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-axon-red/5 rounded-bl-full group-hover:bg-axon-red/20 transition-colors duration-500"></div>
                            <h2 className="text-3xl font-bold text-white mb-2 group-hover:text-axon-red transition-colors">Timers &rarr;</h2>
                            <p className="text-zinc-400 text-sm">Explore Star-Delta, ON/OFF Delay, and Programmable Timers.</p>
                        </motion.div>
                    </Link>

                </div>
            </div>
        </div>
    );
}