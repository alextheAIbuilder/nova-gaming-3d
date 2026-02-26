"use client";

import { motion } from "framer-motion";

export default function SectionHeading({ title, subtitle, accent = "purple" }: { title: string; subtitle: string; accent?: "purple" | "cyan" }) {
  const color = accent === "purple" ? "from-nova-purple to-nova-pink" : "from-nova-cyan to-nova-purple";
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="text-center mb-16"
    >
      <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
        <span className={`bg-gradient-to-r ${color} bg-clip-text text-transparent`}>{title}</span>
      </h2>
      <p className="text-gray-400 text-lg max-w-2xl mx-auto">{subtitle}</p>
      <div className={`neon-line max-w-xs mx-auto mt-6`} />
    </motion.div>
  );
}
