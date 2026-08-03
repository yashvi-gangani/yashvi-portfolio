import { motion } from "framer-motion";
import { GraduationCap, Briefcase } from "lucide-react";
import { education, internships } from "../data/content";

export function Timeline() {
  return (
    <section id="education" className="section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-eyebrow">Background</span>
        <h2 className="section-title">Education & Experience</h2>
      </motion.div>

      <div className="timeline-columns">
        <div className="timeline-col">
          <h3 className="timeline-col-title"><GraduationCap size={18} /> Education</h3>
          {education.map((e, i) => (
            <motion.div
              key={i}
              className="timeline-item"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="timeline-dot" />
              <div>
                <h4>{e.degree}</h4>
                <p className="timeline-sub">{e.institution}</p>
                <p className="timeline-meta">{e.duration}{e.score ? ` · ${e.score}` : ""}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="timeline-col">
          <h3 className="timeline-col-title"><Briefcase size={18} /> Internships</h3>
          {internships.map((e, i) => (
            <motion.div
              key={i}
              className="timeline-item"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="timeline-dot" />
              <div>
                <h4>{e.role}</h4>
                <p className="timeline-sub">{e.company}</p>
                <p className="timeline-meta">{e.duration}</p>
                <ul className="timeline-points">
                  {e.points.map((pt, j) => <li key={j}>{pt}</li>)}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
