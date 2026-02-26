"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const ParticleField = dynamic(() => import("./ParticleField"), { ssr: false });

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ParticleField />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-nova-darker z-[1]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.1)_0%,transparent_70%)] z-[1]" />

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <p className="font-display text-sm md:text-base tracking-[0.3em] text-nova-cyan mb-6 uppercase">
            Next-Gen Gaming Studio
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8"
        >
          <span className="text-glow-purple text-white">We Create</span>
          <br />
          <span className="bg-gradient-to-r from-nova-purple via-nova-pink to-nova-cyan bg-clip-text text-transparent">
            Worlds You Never
          </span>
          <br />
          <span className="text-glow-cyan text-white">Want to Leave</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10"
        >
          Pushing the boundaries of interactive entertainment with cutting-edge
          technology and unforgettable storytelling.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#games"
            className="px-8 py-3 rounded bg-gradient-to-r from-nova-purple to-nova-purple-dark text-white font-display text-sm tracking-wider uppercase hover:shadow-[0_0_30px_rgba(139,92,246,0.4)] transition-all duration-300"
          >
            Explore Games
          </a>
          <a
            href="#studio"
            className="px-8 py-3 rounded border border-nova-cyan text-nova-cyan font-display text-sm tracking-wider uppercase hover:bg-nova-cyan hover:text-black transition-all duration-300"
          >
            Our Studio
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-5 h-8 rounded-full border-2 border-nova-purple/50 flex justify-center pt-1"
        >
          <div className="w-1 h-2 rounded-full bg-nova-purple" />
        </motion.div>
      </motion.div>
    </section>
  );
}
