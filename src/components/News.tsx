"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const articles = [
  {
    date: "Feb 20, 2026",
    tag: "Release",
    title: "Phantom Protocol: Neon Uprising DLC Out Now",
    excerpt: "The biggest expansion yet adds 40+ hours of content, a new district, and the long-awaited co-op mode.",
  },
  {
    date: "Feb 10, 2026",
    tag: "Community",
    title: "Starfall Nexus Surpasses 5 Million Players",
    excerpt: "Our space MMO hits a massive milestone just 3 months after Early Access launch.",
  },
  {
    date: "Jan 28, 2026",
    tag: "Tech",
    title: "Inside Nova Engine 3.0: Our Path to Photorealism",
    excerpt: "A deep dive into the rendering pipeline powering our next generation of games.",
  },
  {
    date: "Jan 15, 2026",
    tag: "Awards",
    title: "Nova Gaming Wins Studio of the Year",
    excerpt: "Honored at the Global Game Awards for our commitment to innovation and player experience.",
  },
];

export default function News() {
  return (
    <section id="news" className="relative py-32 px-6">
      <SectionHeading title="Latest News" subtitle="Stay updated with what's happening at Nova." accent="cyan" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((a, i) => (
          <motion.article
            key={a.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group glass rounded-xl p-8 hover:border-nova-cyan/30 transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs text-gray-500 font-display tracking-wider">{a.date}</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-nova-cyan/10 text-nova-cyan font-display tracking-wider">
                {a.tag}
              </span>
            </div>
            <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-nova-cyan transition-colors duration-300">
              {a.title}
            </h3>
            <p className="text-gray-400 leading-relaxed">{a.excerpt}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
