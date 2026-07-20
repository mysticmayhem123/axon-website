"use client";
import { motion } from "framer-motion";
import Link from "next/link";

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

                    <Link href="/products/mcb-ac">
                        <motion.div whileHover={{ scale: 1.02 }} className="w-full h-80 bg-zinc-900 border border-zinc-800 hover:border-axon-red rounded-sm p-8 flex flex-col justify-end relative overflow-hidden group transition-all cursor-pointer shadow-xl">
                            <h2 className="text-3xl font-bold text-white mb-2 group-hover:text-axon-red transition-colors">AC MCB &rarr;</h2>
                            <p className="text-zinc-400 text-sm">C-Curve 10kA protection for standard alternating current grids (SP to FP).</p>
                        </motion.div>
                    </Link>

                    <Link href="/products/mcb-dc">
                        <motion.div whileHover={{ scale: 1.02 }} className="w-full h-80 bg-zinc-900 border border-zinc-800 hover:border-axon-red rounded-sm p-8 flex flex-col justify-end relative overflow-hidden group transition-all cursor-pointer shadow-xl">
                            <h2 className="text-3xl font-bold text-white mb-2 group-hover:text-axon-red transition-colors">DC MCB &rarr;</h2>
                            <p className="text-zinc-400 text-sm">Specialized 220V direct current interruption for solar and battery storage.</p>
                        </motion.div>
                    </Link>

                    <Link href="/products/mcb-wifi">
                        <motion.div whileHover={{ scale: 1.02 }} className="w-full h-80 bg-zinc-900 border border-zinc-800 hover:border-axon-red rounded-sm p-8 flex flex-col justify-end relative overflow-hidden group transition-all cursor-pointer shadow-xl">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-axon-red/5 rounded-bl-full group-hover:bg-axon-red/20 transition-colors duration-500"></div>
                            <h2 className="text-3xl font-bold text-white mb-2 group-hover:text-axon-red transition-colors">WiFi MCB &rarr;</h2>
                            <p className="text-zinc-400 text-sm">E-Fort smart breakers with remote wireless switching and monitoring logic.</p>
                        </motion.div>
                    </Link>

                </div>
            </div>
        </div>
    );
}