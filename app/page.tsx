"use client";
import { motion, useScroll } from "framer-motion";
import Link from 'next/link';

export default function Home() {
  const { scrollYProgress } = useScroll();

  return (
      <div className="flex flex-col w-full bg-black text-zinc-300 overflow-hidden">

        {/* 0. Telemetry Scroll Bar (Scroll Progress) */}
        <motion.div
            style={{ scaleX: scrollYProgress }}
            className="fixed top-0 left-0 right-0 h-1 bg-axon-red origin-left z-[100]"
        />

        {/* 1. CINEMATIC HERO SECTION */}
        <section className="relative w-full h-[85vh] flex items-center justify-center overflow-hidden bg-black border-b border-zinc-800">

          {/* Subtle Zoom-out effect */}
          <motion.div
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="absolute inset-0 z-0"
          >
            <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
            >
              <source src="/new-video.mp4" type="video/mp4" />
            </video>
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10"></div>

          {/* Staggered Text Reveal */}
          <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { delayChildren: 0.5, staggerChildren: 0.2 }
                }
              }}
              className="relative z-20 w-full max-w-7xl mx-auto px-6 flex flex-col items-start"
          >

            {/* AXON ELECTRIC: Massive, Red, Uppercase, Blocky Font */}
            <motion.h1
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }}
                className="text-10xl md:text-5xl font-black tracking-tighter text-axon-red mb-2 uppercase leading-none"
            >
              Axon Electric
            </motion.h1>

            {/* INNOVATION SUBTITLE: Sizeable, clear, but respects the hierarchy */}
            <motion.h2
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }}
                className="text-4xl md:text-[2.5rem] font-extrabold tracking-tight text-white mb-8 leading-tight max-w-4xl"
            >
              Where Innovation Meets <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-axon-red to-red-500">
              Electricity
              </span>
            </motion.h2>

            <motion.p
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 100, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }}
                className="text-lg md:text-xl text-zinc-300 max-w-2xl mb-10 font-normal leading-relaxed"
            >
              From high-voltage switching to real-time industrial telemetry, we engineer the robust components that drive continuous dynamic infrastructure without failure.
            </motion.p>

            <motion.div
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }}
                className="flex flex-col sm:flex-row gap-4"
            >

              <a
                  href="/all-products-catalog.pdf"
                  download
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-axon-red hover:bg-red-700 text-white font-bold text-sm md:text-base uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(211,47,47,0.4)] hover:shadow-[0_0_30px_rgba(211,47,47,0.6)] rounded-sm"
              >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                Download Full Catalog
              </a>
              <Link href="/contact" className="flex items-center justify-center px-8 py-4 bg-transparent border-2 border-zinc-500 text-white font-bold text-sm md:text-base uppercase tracking-wider hover:border-white transition-all duration-300">
                Contact US
              </Link>
            </motion.div>
          </motion.div>
        </section>

        {/* 2. VALUE PROPOSITION STRIP */}
        <section className="w-full bg-zinc-950 border-b border-zinc-800 text-white">
          <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-zinc-800">
            <div className="flex flex-col md:pr-8 py-2">
              <h3 className="text-white text-lg font-bold mb-1">Zero Downtime</h3>
              <p className="text-zinc-400 text-xs leading-relaxed">ATS panels guaranteeing absolute structural continuity under extreme operational loads.</p>
            </div>
            <div className="flex flex-col md:px-8 py-2">
              <h3 className="text-white text-lg font-bold mb-1">Intelligent Telemetry</h3>
              <p className="text-zinc-400 text-xs leading-relaxed">High-precision digital measurement tracking voltage, current, and frequency metrics seamlessly.</p>
            </div>
            <div className="flex flex-col md:pl-8 py-2">
              <h3 className="text-white text-lg font-bold mb-1">Global Certification</h3>
              <p className="text-zinc-400 text-xs leading-relaxed">All products engineered for durability, safety, and compliance with strict international norms.</p>
            </div>
          </div>
        </section>

        {/* 3. THE MAGNIFICENT CORPORATE STORY (Dark Theme + Asymmetric Slide) */}
        <section className="w-full py-24 bg-black border-b border-zinc-800 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

              {/* Left Banner - Slides from Left */}
              <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="lg:col-span-5 space-y-6"
              >
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-axon-red block">Corporate Profile</span>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
                  Building a High-Performance Legacy Since 2009.
                </h2>
                <p className="text-zinc-400 leading-relaxed font-normal">
                  Evolving from an ambitious engineering group into a cornerstone industrial enterprise, Axon Electric Corporation has spent over a decade delivering market-leading automation and power distribution architecture.
                </p>
                {/* Darkened Info Box */}
                <div className="p-6 bg-zinc-900 border-l-4 border-axon-red">
                  <span className="block text-sm font-bold uppercase tracking-wider text-white mb-1">Operational Footprint</span>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Headquartered in the premier industrial hub of **Peenya Industrial Area (4th Phase, Bengaluru)**, Axon coordinates comprehensive pan-India supply metrics alongside expanding offshore distribution operations.
                  </p>
                </div>
              </motion.div>

              {/* Core Pillars Grid - Slides from Right */}
              <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4"
              >
                <div className="space-y-2">
                  <div className="text-xl font-bold text-white flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-axon-red block"></span> Our Mission
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">To fundamentally revolutionize industrial electrical architecture through advanced, energy-efficient, and structurally dependable solutions.</p>
                </div>

                <div className="space-y-2">
                  <div className="text-xl font-bold text-white flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-zinc-700 block"></span> Engineering Expertise
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">Decades of foundational technical capability dedicated to continuous client support, performance tuning, and rigorous safety compliance.</p>
                </div>

                <div className="space-y-2">
                  <div className="text-xl font-bold text-white flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-zinc-700 block"></span> Progressive Culture
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">Nurturing a high-tempo workspace built around constant technical discovery, cross-functional engineering collaboration, and performance.</p>
                </div>

                <div className="space-y-2">
                  <div className="text-xl font-bold text-white flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-axon-red block"></span> Regional Tuning
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">Fusing localized infrastructure engineering knowledge with high-end international production rules for a competitive advantage.</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 4. CERTIFICATIONS & COMPLIANCE PANEL (Dark Theme + Cascade Reveal) */}
        <section className="w-full py-24 bg-zinc-950 border-b border-zinc-800">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-axon-red block">Quality Assurance</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                Rigorous Compliance. Uncompromised Protection.
              </h2>
            </div>

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
                }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {/* Cert Cards - Dark Mode Applied */}
              <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="p-6 bg-zinc-900 border border-zinc-800 rounded-sm hover:border-axon-red transition-all group">
                <div className="font-mono text-xs font-bold text-axon-red mb-2">MANAGEMENT QUALITY</div>
                <h4 className="text-lg font-bold text-white mb-1">ISO 9001:2015</h4>
                <p className="text-xs text-zinc-400 leading-relaxed">Certified quality framework regulating the manufacturing, configuration, and supply logistics of advanced industrial panels.</p>
              </motion.div>

              <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="p-6 bg-zinc-900 border border-zinc-800 rounded-sm hover:border-axon-red transition-all group">
                <div className="font-mono text-xs font-bold text-axon-red mb-2">EUROPEAN DEFENSE</div>
                <h4 className="text-lg font-bold text-white mb-1">CE Marking</h4>
                <p className="text-xs text-zinc-400 leading-relaxed">Verified adherence to low-voltage regulatory blueprints (Directive 2014/35/EU) ensuring broad international compatibility.</p>
              </motion.div>

              <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="p-6 bg-zinc-900 border border-zinc-800 rounded-sm hover:border-axon-red transition-all group">
                <div className="font-mono text-xs font-bold text-axon-red mb-2">DOMESTIC STANDARD</div>
                <h4 className="text-lg font-bold text-white mb-1">BIS (ISI) Approved</h4>
                <p className="text-xs text-zinc-400 leading-relaxed">Formal Bureau of Indian Standards execution verification for MCB and RCCB layers under stringent IS/IEC 60898-1 directives.</p>
              </motion.div>

              <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="p-6 bg-zinc-900 border border-zinc-800 rounded-sm hover:border-axon-red transition-all group">
                <div className="font-mono text-xs font-bold text-axon-red mb-2">CONSULTANT ENDORSED</div>
                <h4 className="text-lg font-bold text-white mb-1">Poorna Engineering</h4>
                <p className="text-xs text-zinc-400 leading-relaxed">Formally authorized tracking for AX1, AX2, and AX3 switching series ranging up to 4000A with precise phase monitoring rules.</p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* 5. INDUSTRIAL FOOTPRINT & PROJECT SCALE (Dark Theme) */}
        <section className="w-full py-24 bg-black">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

              <div className="lg:col-span-5 space-y-6">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-axon-red block">Proven Delivery</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                  Trusted by Infrastructure Leaders.
                </h2>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Whether deploying large-scale utility components or protecting fast-moving consumer electronics manufacturing lines, Axon supplies standard-setting uptime profiles.
                </p>

                <div className="pt-4 border-t border-zinc-800 grid grid-cols-2 gap-4">
                  <div>
                    <span className="block text-2xl font-black text-white">450M+</span>
                    <span className="text-xs text-zinc-500 uppercase font-semibold">MINR Scale Trajectory</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-black text-axon-red">100%</span>
                    <span className="text-xs text-zinc-500 uppercase font-semibold">Compliance Rating</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                {/* Project Cards - Dark Mode Adjusted */}
                <div className="p-6 border border-zinc-800 bg-zinc-900/30 rounded-sm hover:border-axon-red transition-all">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-lg font-bold text-white">Adani Solar Power Systems</h4>
                    <span className="px-2.5 py-0.5 bg-green-900/30 text-green-400 border border-green-800/50 rounded-full font-mono text-[10px] font-bold uppercase">6 Major Projects</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">Successful integration and configuration of comprehensive electrical frameworks to guarantee clean, sustainable energy grid generation safety.</p>
                </div>

                <div className="p-6 border border-zinc-800 bg-zinc-900/30 rounded-sm hover:border-axon-red transition-all">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-lg font-bold text-white">OPPO & VIVO Production Lines</h4>
                    <span className="px-2.5 py-0.5 bg-blue-900/30 text-blue-400 border border-blue-800/50 rounded-full font-mono text-[10px] font-bold uppercase">Infrastructure Lead</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">Multi-year primary electrical hardware layout provisioning for massive electronics assembly and factory infrastructure expansion projects.</p>
                </div>

                <div className="p-6 border border-zinc-800 bg-zinc-900/30 rounded-sm hover:border-axon-red transition-all">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-lg font-bold text-white">Premium Commercial Engineering</h4>
                    <span className="px-2.5 py-0.5 bg-zinc-800 text-zinc-300 border border-zinc-700 rounded-full font-mono text-[10px] font-bold uppercase">Enterprise Tier</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">Trusted operational equipment partner for major corporate builders and manufacturers including Sobha Infrastructure, Sentosa Projects, and Concorde Group.</p>
                </div>
              </div>

            </div>
          </div>
        </section>

      </div>
  );
}