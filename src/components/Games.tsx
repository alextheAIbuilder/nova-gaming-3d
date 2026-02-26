"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const games = [
  {
    title: "Phantom Protocol",
    genre: "Action RPG",
    desc: "Infiltrate a neon-soaked megacity as a rogue AI agent. Shape the fate of humanity in this open-world cyberpunk epic.",
    status: "Available Now",
    color: "nova-purple",
    gradient: "from-purple-900/40 to-purple-600/10",
  },
  {
    title: "Starfall Nexus",
    genre: "Space MMO",
    desc: "Command fleets across procedurally generated galaxies. Build empires, forge alliances, and wage war among the stars.",
    status: "Early Access",
    color: "nova-cyan",
    gradient: "from-cyan-900/40 to-cyan-600/10",
  },
  {
    title: "Echoes of Ruin",
    genre: "Survival Horror",
    desc: "Trapped in a collapsing dimension, solve reality-bending puzzles while evading entities beyond comprehension.",
    status: "Coming 2026",
    color: "nova-pink",
    gradient: "from-pink-900/40 to-pink-600/10",
  },
  {
    title: "Velocity Zero",
    genre: "Racing / Combat",
    desc: "Anti-gravity racing meets vehicular combat in hyper-stylized arenas. 60 tracks. Zero mercy.",
    status: "In Development",
    color: "nova-purple",
    gradient: "from-purple-900/40 to-indigo-600/10",
  },
];

export default function Games() {
  return (
    <section id="games" className="relative py-32 px-6">
      <SectionHeading title="Our Games" subtitle="Worlds crafted with obsession. Played with passion." />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {games.map((game, i) => (
          <motion.div
            key={game.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`group relative rounded-xl overflow-hidden bg-gradient-to-br ${game.gradient} border border-nova-border hover:border-${game.color}/40 transition-all duration-500`}
          >
            {/* Decorative grid */}
            <div className="absolute inset-0 opacity-5">
              <div className="w-full h-full" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
            </div>

            <div className="relative p-8 md:p-10">
              <div className="flex items-center justify-between mb-4">
                <span className={`font-display text-xs tracking-widest uppercase text-${game.color}`}>
                  {game.genre}
                </span>
                <span className={`text-xs px-3 py-1 rounded-full border border-${game.color}/30 text-${game.color}/80`}>
                  {game.status}
                </span>
              </div>

              <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-glow-purple transition-all duration-300">
                {game.title}
              </h3>
              <p className="text-gray-400 leading-relaxed mb-6">{game.desc}</p>

              <div className="flex items-center text-sm text-gray-500 group-hover:text-nova-cyan transition-colors duration-300 font-display tracking-wider uppercase">
                Learn More
                <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
