"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const stats = [
  { value: "200+", label: "Team Members" },
  { value: "12M+", label: "Players Worldwide" },
  { value: "4", label: "Award-Winning Titles" },
  { value: "2018", label: "Founded" },
];

const values = [
  { icon: "🎮", title: "Player First", desc: "Every decision starts with the player experience. No compromises." },
  { icon: "🔬", title: "Innovation", desc: "We push tech boundaries — custom engines, AI-driven narratives, ray-traced worlds." },
  { icon: "🌍", title: "Inclusive Worlds", desc: "Our games reflect the diversity of those who play them." },
  { icon: "⚡", title: "Relentless Quality", desc: "We ship when it's ready. Period." },
];

export default function Studio() {
  return (
    <section id="studio" className="relative py-32 px-6">
      {/* Background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(6,182,212,0.05)_0%,transparent_60%)]" />

      <div className="relative">
        <SectionHeading title="The Studio" subtitle="Built by gamers. Driven by craft." accent="cyan" />

        {/* Stats */}
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass rounded-xl p-6 text-center"
            >
              <div className="font-display text-3xl md:text-4xl font-bold bg-gradient-to-r from-nova-cyan to-nova-purple bg-clip-text text-transparent mb-2">
                {s.value}
              </div>
              <div className="text-gray-500 text-sm tracking-wider uppercase font-display">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Values */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex gap-5 items-start"
            >
              <div className="text-3xl mt-1">{v.icon}</div>
              <div>
                <h3 className="font-display text-lg font-bold text-white mb-2">{v.title}</h3>
                <p className="text-gray-400 leading-relaxed">{v.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
