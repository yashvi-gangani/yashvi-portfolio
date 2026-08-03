import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { certificates } from "../data/content";

export function Certificates() {
  return (
    <section id="certificates" className="section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-eyebrow">Certifications</span>
        <h2 className="section-title">Courses & Certificates</h2>
      </motion.div>

      <div className="cert-grid">
        {certificates.map((c, i) => (
          <motion.div
            key={c.name}
            className="cert-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <Award size={20} className="cert-icon" />
            <div>
              <h4>{c.name}</h4>
              <p className="cert-meta">{c.issuer} · {c.date}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
