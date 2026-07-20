"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function DistributionBoardsJunction() {
    return (
        <div className="w-full min-h-screen bg-black py-16 px-6 flex items-center justify-center">
            <div className="max-w-7xl mx-auto w-full">

                <div className="text-xs font-mono text-zinc-500 mb-12 uppercase tracking-widest absolute top-32">
                    <Link href="/" className="hover:text-axon-red transition-colors">Home</Link>
                    <span className="mx-2">/</span>
                    <span className="text-white">Products</span>
                    <span className="mx-2">/</span>
                    <span className="text-axon-red">Distribution Boards</span>
                </div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-4">
                        Distribution <span className="text-axon-red">Boards.</span>
                    </h1>
                    <p className="text-zinc-400 max-w-2xl mx-auto">
                        Select a series below to explore our industrial-grade power distribution hubs, enclosures, and IP67-rated waterproof architectures.
                    </p>
                </motion.div>

                {/* 5-Branch Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    <Link href="/products/db-prime">
                        <motion.div whileHover={{ scale: 1.02 }} className="w-full h-64 bg-zinc-900 border border-zinc-800 hover:border-axon-red rounded-sm p-8 flex flex-col justify-end relative overflow-hidden group transition-all cursor-pointer">
                            <h2 className="text-2xl font-bold text-white mb-1 group-hover:text-axon-red transition-colors">Prime+ Series &rarr;</h2>
                            <p className="text-zinc-400 text-sm">SPN & TPN Double Door DBs.</p>
                        </motion.div>
                    </Link>

                    <Link href="/products/db-alpha">
                        <motion.div whileHover={{ scale: 1.02 }} className="w-full h-64 bg-zinc-900 border border-zinc-800 hover:border-axon-red rounded-sm p-8 flex flex-col justify-end relative overflow-hidden group transition-all cursor-pointer">
                            <h2 className="text-2xl font-bold text-white mb-1 group-hover:text-axon-red transition-colors">Alpha+ Series &rarr;</h2>
                            <p className="text-zinc-400 text-sm">Premium SPN & TPN DBs.</p>
                        </motion.div>
                    </Link>

                    <Link href="/products/db-elite">
                        <motion.div whileHover={{ scale: 1.02 }} className="w-full h-64 bg-zinc-900 border border-zinc-800 hover:border-axon-red rounded-sm p-8 flex flex-col justify-end relative overflow-hidden group transition-all cursor-pointer">
                            <h2 className="text-2xl font-bold text-white mb-1 group-hover:text-axon-red transition-colors">Elite+ Series &rarr;</h2>
                            <p className="text-zinc-400 text-sm">Architectural SPN & TPN DBs.</p>
                        </motion.div>
                    </Link>

                    <Link href="/products/db-ip67">
                        <motion.div whileHover={{ scale: 1.02 }} className="w-full h-64 bg-zinc-900 border border-zinc-800 hover:border-axon-red rounded-sm p-8 flex flex-col justify-end relative overflow-hidden group transition-all cursor-pointer md:col-span-1">
                            <h2 className="text-2xl font-bold text-white mb-1 group-hover:text-axon-red transition-colors">IP 67 Series &rarr;</h2>
                            <p className="text-zinc-400 text-sm">Waterproof / Dustproof DBs.</p>
                        </motion.div>
                    </Link>

                    <Link href="/products/db-accessories">
                        <motion.div whileHover={{ scale: 1.02 }} className="w-full h-64 bg-zinc-900 border border-zinc-800 hover:border-axon-red rounded-sm p-8 flex flex-col justify-end relative overflow-hidden group transition-all cursor-pointer md:col-span-2">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-axon-red/5 rounded-bl-full group-hover:bg-axon-red/20 transition-colors duration-500"></div>
                            <h2 className="text-2xl font-bold text-white mb-1 group-hover:text-axon-red transition-colors">Enclosures & Plugs &rarr;</h2>
                            <p className="text-zinc-400 text-sm">MCB Enclosures, AC Plug DBs, and Metal Clad Plugs.</p>
                        </motion.div>
                    </Link>

                </div>
            </div>
        </div>
    );
}