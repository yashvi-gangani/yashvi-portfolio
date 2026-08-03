import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Download, ChevronDown } from "lucide-react";
import { profile } from "../data/content";

export function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-glow hero-glow-1" />
      <div className="hero-glow hero-glow-2" />
      <div className="hero-grid" />

      <div className="hero-content">
        <motion.div
          className="hero-photo-wrap"
          initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="hero-photo-ring" />
          <img src={profile.photoSrc} alt={profile.name} className="hero-photo" />
        </motion.div>

        <motion.div
          className="hero-text"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <span className="hero-eyebrow">Hello, I'm</span>
          <h1 className="hero-name">{profile.name}</h1>
          <h2 className="hero-tagline">{profile.tagline}</h2>
          <p className="hero-bio">{profile.bio}</p>

          <div className="hero-badges">
            {profile.statusBadges.map((b) => (
              <span key={b} className="hero-badge">{b}</span>
            ))}
          </div>

          <div className="hero-actions">
            <a href={profile.resumeLink} className="btn btn-primary" download>
              <Download size={16} /> Download Resume
            </a>
            <a href="#contact" className="btn btn-ghost">
              <Mail size={16} /> Get in Touch
            </a>
          </div>

          <div className="hero-socials">
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={20} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={20} /></a>
            <a href={`mailto:${profile.email}`}><Mail size={20} /></a>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="hero-scroll-hint"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <ChevronDown size={22} />
      </motion.a>
    </section>
  );
}
