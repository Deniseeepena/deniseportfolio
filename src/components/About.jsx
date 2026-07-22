import { motion } from "framer-motion";
import Reveal from "./Reveal.jsx";
import PhotoCollage from "./PhotoCollage.jsx";
import useTilt from "../hooks/useTilt.js";
import { useLanguage } from "../context/LanguageContext.jsx";

const STATUSES = ["progress", "done", "done"];
const ease = [0.16, 1, 0.3, 1];
const TRUNK_DURATION = 0.9;

function RichText({ parts }) {
  return parts.map((part, i) =>
    part.h ? (
      <strong key={i} className="about-highlight">
        {part.t}
      </strong>
    ) : (
      <span key={i}>{part.t}</span>
    )
  );
}

function TimelineCard({ item, index, total }) {
  const { t } = useLanguage();
  const tilt = useTilt(6);
  const fromLeft = index % 2 === 0;

  // Timed so the dot "pops" right as the growing trunk line above reaches
  // it, then the card slides in — one line splitting off a card at a time
  // as it draws downward, instead of everything fading in at once.
  const segment = TRUNK_DURATION / total;
  const dotDelay = Math.max(0, (index + 1) * segment - 0.1);
  const cardDelay = dotDelay + 0.1;

  return (
    <div className="timeline-item">
      <motion.div
        className="timeline-dot"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.3, delay: dotDelay, ease: [0.34, 1.56, 0.64, 1] }}
      />
      <motion.div
        ref={tilt.ref}
        className="timeline-card glass-card"
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        initial={{ opacity: 0, x: fromLeft ? -36 : 36, y: 16 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, delay: cardDelay, ease }}
      >
        <span className={`badge-status badge-${item.status}`}>
          {item.status === "progress" ? t.about.statusProgress : t.about.statusDone}
        </span>
        <h3>{item.title}</h3>
        <p className="timeline-org">{item.org}</p>
        <p className="timeline-desc">{item.desc}</p>
      </motion.div>
    </div>
  );
}

export default function About() {
  const { t } = useLanguage();
  const education = t.about.education.map((item, i) => ({ ...item, status: STATUSES[i] }));

  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <Reveal>
          <p className="section-eyebrow">{t.about.eyebrow}</p>
          <h2 className="section-title">{t.about.title}</h2>
          <p className="lead-text">
            <RichText parts={t.about.p1} />
          </p>
          <p className="lead-text">
            <RichText parts={t.about.p2} />
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <PhotoCollage />
        </Reveal>
      </div>

      <div className="container" style={{ marginTop: "5rem" }}>
        <Reveal className="text-center">
          <p className="section-eyebrow">{t.about.eduEyebrow}</p>
          <h3 className="section-title" style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", marginBottom: "3rem" }}>
            {t.about.eduTitle}
          </h3>
        </Reveal>

        <div className="timeline">
          <motion.div
            className="timeline-trunk"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: TRUNK_DURATION, ease: "easeInOut" }}
          />
          {education.map((item, i) => (
            <TimelineCard key={item.title} item={item} index={i} total={education.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
