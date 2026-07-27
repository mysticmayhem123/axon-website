"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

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

                {/* 3-Branch Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Prime+ Series Card */}
                    <Link href="/products/db-prime">
                        <motion.div whileHover={{ scale: 1.02 }} className="w-full h-80 bg-zinc-900 border border-zinc-800 hover:border-axon-red rounded-sm p-6 flex flex-col relative overflow-hidden group transition-all cursor-pointer">
                            {/* Explicit Height Image Container */}
                            <div className="relative w-full h-48 mb-6">
                                <Image
                                    src="/primeplus.JPG"
                                    alt="Prime+ Series DB"
                                    fill
                                    className="object-contain opacity-80 group-hover:opacity-100 transition-all duration-500 z-0"
                                />
                            </div>
                            {/* Text Container at the bottom */}
                            <div className="relative z-10 w-full mt-auto text-left">
                                <h2 className="text-xl md:text-2xl font-bold text-axon-red transition-colors">Prime+ Series &rarr;</h2>
                            </div>
                        </motion.div>
                    </Link>

                    {/* IP 67 Series Card */}
                    <Link href="/products/db-ip67">
                        <motion.div whileHover={{ scale: 1.02 }} className="w-full h-80 bg-zinc-900 border border-zinc-800 hover:border-axon-red rounded-sm p-6 flex flex-col relative overflow-hidden group transition-all cursor-pointer">
                            {/* Explicit Height Image Container */}
                            <div className="relative w-full h-48 mb-6">
                                <Image
                                    src="/new-ip67.png"
                                    alt="IP 67 Series DB"
                                    fill
                                    className="object-contain opacity-80 group-hover:opacity-100 transition-all duration-500 z-0"
                                />
                            </div>
                            {/* Text Container at the bottom */}
                            <div className="relative z-10 w-full mt-auto text-left">
                                <h2 className="text-xl md:text-2xl font-bold text-axon-red transition-colors">IP 67 Series &rarr;</h2>
                            </div>
                        </motion.div>
                    </Link>

                    {/* Accessories Card */}
                    <Link href="/products/db-accessories">
                        <motion.div whileHover={{ scale: 1.02 }} className="w-full h-80 bg-zinc-900 border border-zinc-800 hover:border-axon-red rounded-sm p-6 flex flex-col relative overflow-hidden group transition-all cursor-pointer">
                            {/* Decorative Background Element */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-axon-red/5 rounded-bl-full group-hover:bg-axon-red/10 transition-colors duration-500 z-0 pointer-events-none"></div>

                            {/* Explicit Height Image Container */}
                            <div className="relative w-full h-48 mb-6 z-10">
                                <Image
                                    src="/plug-and-socket.png"
                                    alt="DB Accessories"
                                    fill
                                    className="object-contain opacity-80 group-hover:opacity-100 transition-all duration-500"
                                />
                            </div>

                            {/* Text Container at the bottom */}
                            <div className="relative z-20 w-full mt-auto text-left">
                                <h2 className="text-xl md:text-2xl font-bold text-axon-red leading-tight transition-colors">DB and metal clad plug and sockets &rarr;</h2>
                            </div>
                        </motion.div>
                    </Link>

                </div>
            </div>
        </div>
    );
}