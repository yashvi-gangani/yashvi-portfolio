import { motion } from "framer-motion";
import { Mail, Github, Linkedin, MapPin } from "lucide-react";
import { profile } from "../data/content";

export function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-eyebrow">Contact</span>
        <h2 className="section-title">Let's work together</h2>
        <p className="contact-sub">Open to Software Engineering opportunities — feel free to reach out.</p>
      </motion.div>

      <motion.div
        className="contact-grid"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <a href={`mailto:${profile.email}`} className="contact-card">
          <Mail size={22} />
          <span>{profile.email}</span>
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" className="contact-card">
          <Github size={22} />
          <span>GitHub</span>
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-card">
          <Linkedin size={22} />
          <span>LinkedIn</span>
        </a>
        <div className="contact-card contact-card-static">
          <MapPin size={22} />
          <span>{profile.location}</span>
        </div>
      </motion.div>
    </section>
  );
}
