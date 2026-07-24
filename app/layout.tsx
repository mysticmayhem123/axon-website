import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
    title: "Axon Electric | Precision Electrical Solutions",
    description: "Manufacturers and Suppliers of ATS, MTS, Digital Meters, Relays, and Switchgears.",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
        <body className="antialiased flex flex-col min-h-screen justify-between selection:bg-axon-red selection:text-black">

        <header className="bg-zinc-900 backdrop-blur-lg border-b bg-black sticky top-0 z-50">
            {/* 1. CHANGED h-20 to h-24 to make the navbar slightly taller */}
            <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">

                <Link href="/" className="flex items-center bg-white-950 px-4 py-2 rounded-md shadow-sm hover:opacity-90 transition-opacity">
                    <Image
                        src="/axonlogoblk.png"
                        alt="Axon Electric Logo"
                        width={10000}
                        height={750}

                        className="h-20 w-auto object-contain contrast-100 brightness-100"
                        priority
                    />
                </Link>

                {/* ... rest of your nav code ... */}

                <nav className="flex flex-wrap sm:flex-nowrap items-center justify-end gap-3 sm:gap-8 text-xs sm:text-sm font-medium text-white h-full">

                    {/* NEW PLAIN TEXT HOME LINK */}
                    <Link href="/" className="cursor-pointer hover:text-axon-red transition-colors flex items-center">
                        Home
                    </Link>

                    <div className="group h-full flex items-center">
                        {/* HIDDEN CHECKBOX FOR MOBILE TOGGLE */}
                        <input type="checkbox" id="mobile-dropdown" className="peer hidden" />

                        {/* CHANGED FROM <span> TO <label> */}
                        <label htmlFor="mobile-dropdown" className="cursor-pointer hover:text-axon-red transition-colors flex items-center gap-1">
                            Products
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="group-hover:rotate-180 peer-checked:rotate-180 transition-transform duration-300">
                                <polyline points="6 9 12 15 18 9"></polyline>
                            </svg>
                        </label>

                        {/* DROPDOWN MENU (Opacity fixed to solid black) */}
                        <div className="fixed top-24 left-0 w-full bg-black backdrop-blur-xl border-t border-b border-zinc-800 invisible opacity-0 group-hover:opacity-100 group-hover:visible peer-checked:opacity-100 peer-checked:visible transition-all duration-300 z-50">
                            <div className="max-w-7xl mx-auto px-6 py-10">
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-y-6 gap-x-8">
                                    <Link href="/products/ats-inbuilt" className="text-zinc-400 hover:text-white border-l-2 border-transparent hover:border-axon-red pl-3 transition-all duration-200">
                                        Automatic Transfer Switch
                                    </Link>
                                    <Link href="/products/mts" className="text-zinc-400 hover:text-white border-l-2 border-transparent hover:border-axon-red pl-3 transition-all duration-200">
                                        Manual Transfer Switch
                                    </Link>
                                    <Link href="/products/ats-solenoid" className="text-zinc-400 hover:text-white border-l-2 border-transparent hover:border-axon-red pl-3 transition-all duration-200">
                                        Automatic Transfer Switch minature and general versions
                                    </Link>
                                    <Link href="/products/mcb" className="text-zinc-400 hover:text-white border-l-2 border-transparent hover:border-axon-red pl-3 transition-all duration-200">
                                        Miniature Circuit Breaker
                                    </Link>
                                    <Link href="/products/spd" className="text-zinc-400 hover:text-white border-l-2 border-transparent hover:border-axon-red pl-3 transition-all duration-200">
                                        Surge Protection Device
                                    </Link>
                                    <Link href="/products/hour-meter" className="text-zinc-400 hover:text-white border-l-2 border-transparent hover:border-axon-red pl-3 transition-all duration-200">
                                        Hour Meter
                                    </Link>
                                    <Link href="/products/thermostat" className="text-zinc-400 hover:text-white border-l-2 border-transparent hover:border-axon-red pl-3 transition-all duration-200">
                                        Thermostat
                                    </Link>
                                    <Link href="/products/relays-timers" className="text-zinc-400 hover:text-white border-l-2 border-transparent hover:border-axon-red pl-3 transition-all duration-200">
                                        Relay and Timers
                                    </Link>
                                    <Link href="/products/distribution-boards" className="text-zinc-400 hover:text-white border-l-2 border-transparent hover:border-axon-red pl-3 transition-all duration-200">
                                        Distribution Boards
                                    </Link>
                                    <Link href="/products/inverter" className="text-zinc-400 hover:text-white border-l-2 border-transparent hover:border-axon-red pl-3 transition-all duration-200">
                                        Inverter
                                    </Link>
                                    <Link href="/products/va-protector" className="text-zinc-400 hover:text-white border-l-2 border-transparent hover:border-axon-red pl-3 transition-all duration-200">
                                        VA Protector
                                    </Link>
                                    <Link href="/products/automatic-phase-selector-switch" className="text-zinc-400 hover:text-white border-l-2 border-transparent hover:border-axon-red pl-3 transition-all duration-200">
                                        Automatic Phase Selector Switch
                                    </Link>
                                    <Link href="/products/accl" className="text-zinc-400 hover:text-white border-l-2 border-transparent hover:border-axon-red pl-3 transition-all duration-200">
                                        ACCL
                                    </Link>
                                    <Link href="/products/fire-extinguisher" className="text-zinc-400 hover:text-white border-l-2 border-transparent hover:border-axon-red pl-3 transition-all duration-200">
                                        Fire Extinguisher
                                    </Link>
                                    <Link href="/products/star-delta-starter" className="text-zinc-400 hover:text-white border-l-2 border-transparent hover:border-axon-red pl-3 transition-all duration-200">
                                        Star Delta Stater
                                    </Link>
                                    <Link href="/products/isolators" className="text-zinc-400 hover:text-white border-l-2 border-transparent hover:border-axon-red pl-3 transition-all duration-200">
                                        Isolators
                                    </Link>
                                    <Link href="/products/rccb" className="text-zinc-400 hover:text-white border-l-2 border-transparent hover:border-axon-red pl-3 transition-all duration-200">
                                        Residual Current Circuit Breaker
                                    </Link>
                                    <Link href="/products/mcos" className="text-zinc-400 hover:text-white border-l-2 border-transparent hover:border-axon-red pl-3 transition-all duration-200">
                                        Miniature Change Over Switch
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    <nav className="flex items-center gap-3 sm:gap-8">
                        <Link href="/events" className="text-zinc-300 hover:text-axon-red transition-colors">
                            Events
                        </Link>
                        <Link href="/blogs" className="text-zinc-300 hover:text-axon-red transition-colors">
                            Blogs
                        </Link>
                    </nav>

                    <Link href="/contact" className="cursor-pointer hover:text-axon-red transition-colors">Contact</Link>
                </nav>
            </div>
        </header>

        <main className="flex-grow">
            {children}
        </main>

        <footer className="border-t border-zinc-800 bg-black p-8 text-center text-xs text-zinc-500">
            <p>&copy; {new Date().getFullYear()} Axon Electric Corporation. All rights reserved.</p>
        </footer>
        </body>
        </html>
    );
}