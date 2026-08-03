import { motion } from "framer-motion";
import { Code2, Layers, Cpu } from "lucide-react";
import { projects } from "../data/content";

const STATS = [
  { icon: Code2, label: "Projects Built", value: `${projects.length}+` },
  { icon: Layers, label: "Core Stack", value: "MERN" },
  { icon: Cpu, label: "Focus Area", value: "Systems & Backend" },
];

export function About() {
  return (
    <section id="about" className="section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-eyebrow">About Me</span>
        <h2 className="section-title">A bit more about what I do</h2>
      </motion.div>

      <div className="stat-grid">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            className="stat-card-3d"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <s.icon size={22} className="stat-icon" />
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
