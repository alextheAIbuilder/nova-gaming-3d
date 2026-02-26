"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const positions = [
  { title: "Senior Graphics Engineer", team: "Engine", location: "Remote / LA", type: "Full-time" },
  { title: "Narrative Designer", team: "Creative", location: "Remote", type: "Full-time" },
  { title: "Senior UI/UX Designer", team: "Design", location: "LA", type: "Full-time" },
  { title: "Multiplayer Network Engineer", team: "Online", location: "Remote / London", type: "Full-time" },
  { title: "Technical Artist", team: "Art", location: "Remote", type: "Contract" },
  { title: "Community Manager", team: "Marketing", location: "Remote", type: "Full-time" },
];

export default function Careers() {
  return (
    <section id="careers" className="relative py-32 px-6">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(139,92,246,0.05)_0%,transparent_60%)]" />

      <div className="relative">
        <SectionHeading title="Join the Team" subtitle="We're always looking for passionate people who want to build the future of gaming." />

        <div className="max-w-4xl mx-auto space-y-4">
          {positions.map((pos, i) => (
            <motion.div
              key={pos.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group glass rounded-lg p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-nova-purple/30 transition-all duration-300 cursor-pointer"
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-white group-hover:text-nova-purple transition-colors">
                  {pos.title}
                </h3>
                <div className="flex gap-3 mt-1 text-sm text-gray-500">
                  <span>{pos.team}</span>
                  <span>•</span>
                  <span>{pos.location}</span>
                  <span>•</span>
                  <span>{pos.type}</span>
                </div>
              </div>
              <div className="font-display text-sm tracking-wider text-nova-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 uppercase shrink-0">
                Apply
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 mb-4">Don&apos;t see your role? We&apos;re always open to exceptional talent.</p>
          <a
            href="mailto:careers@novagaming.gg"
            className="inline-block px-6 py-3 rounded border border-nova-purple/50 text-nova-purple hover:bg-nova-purple hover:text-white transition-all duration-300 font-display text-sm tracking-wider uppercase"
          >
            Send Open Application
          </a>
        </motion.div>
      </div>
    </section>
  );
}
