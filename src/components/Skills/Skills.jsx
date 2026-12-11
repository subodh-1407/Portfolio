import { useState } from "react";
import { SkillsInfo } from "../../constants";
import "./Skills.css";

const concepts = [
  "Data Structures & Algorithms",
  "OOP",
  "DBMS",
  "SDLC",
  "Agile / Scrum",
  "Web Performance Optimization",
  "Responsive Design",
  "SEO",
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section
      id="skills"
      className="skills-trade px-[7vw] py-14 font-sans md:py-20 lg:px-portfolio lg:py-24"
      aria-labelledby="skills-title"
    >
      <div data-reveal className="skills-heading">
        <p className="skills-kicker">Skills</p>
        <h2 id="skills-title" className="skills-title">Tools of the trade</h2>
      </div>

      <div data-reveal className="skills-tabs" role="group" aria-label="Skill categories">
        {SkillsInfo.map(({ title }, index) => (
          <button
            key={title}
            type="button"
            className={`skill-tab${activeCategory === index ? " active" : ""}`}
            aria-pressed={activeCategory === index}
            aria-controls="skills-panel"
            onClick={() => setActiveCategory(index)}
          >
            {title}
          </button>
        ))}
      </div>

      <ul data-reveal id="skills-panel" className="skills-panel" aria-label={SkillsInfo[activeCategory].title}>
        {SkillsInfo[activeCategory].skills.map(({ name, logo }, index) => (
          <li key={name} className="skill-tile motion-skill" style={{ "--motion-delay": Math.min(index, 11) * 35 + "ms" }}>
            <img src={logo} alt="" className="skill-icon" loading="lazy" />
            <span className="skill-name">{name}</span>
          </li>
        ))}
      </ul>

      <div data-reveal className="concepts-wrap">
        <h3 className="concepts-label">Concepts &amp; practices</h3>
        <ul className="concepts-cloud">
          {concepts.map((concept) => <li key={concept} className="concept-pill">{concept}</li>)}
        </ul>
      </div>
    </section>
  );
}
