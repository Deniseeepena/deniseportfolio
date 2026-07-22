import Reveal from "./Reveal.jsx";
import useTilt from "../hooks/useTilt.js";
import { useLanguage } from "../context/LanguageContext.jsx";

const SKILLS = [
  { icon: "devicon-html5-plain colored", label: "HTML5" },
  { icon: "devicon-css3-plain colored", label: "CSS3" },
  { icon: "devicon-bootstrap-plain colored", label: "Bootstrap" },
  { icon: "devicon-javascript-plain colored", label: "JavaScript" },
  { icon: "devicon-mysql-plain colored", label: "SQL" },
  { icon: "devicon-rails-plain colored", label: "Ruby on Rails" },
];

function SkillCard({ icon, label }) {
  const tilt = useTilt(10);
  return (
    <div
      ref={tilt.ref}
      className="skill-card glass-card"
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
    >
      <i className={icon} />
      <p>{label}</p>
    </div>
  );
}

export default function Skills() {
  const { t } = useLanguage();
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal className="text-center">
          <p className="section-eyebrow">{t.skills.eyebrow}</p>
          <h2 className="section-title" style={{ marginBottom: "3rem" }}>
            {t.skills.title}
          </h2>
        </Reveal>
        <div className="skills-grid">
          {SKILLS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <SkillCard {...s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
