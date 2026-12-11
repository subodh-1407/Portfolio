import { useEffect, useRef, useState } from "react";
import { FiPause, FiPlay } from "react-icons/fi";
import { SkillsInfo } from "../../constants";
import "./SkillMarquee.css";

const skills = [...new Map(
  SkillsInfo.flatMap(({ skills }) => skills.map((skill) => [skill.name, skill])),
).values()];

export default function SkillMarquee() {
  const [paused, setPaused] = useState(false);
  const marquee = useRef(null);

  useEffect(() => {
    const element = marquee.current;
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.offscreen = String(!entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="skill-marquee" ref={marquee}>
      <div className="skill-marquee-viewport" aria-hidden="true">
        <div className="skill-marquee-track" data-paused={paused}>
          {[0, 1].map((copy) => (
            <div className="skill-marquee-group" key={copy}>
              {skills.map(({ name, logo }) => (
                <div className="skill-marquee-item" key={name}>
                  <img src={logo} alt="" width="22" height="22" />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="skill-marquee-toggle"
        aria-label={paused ? "Resume scrolling skill logos" : "Pause scrolling skill logos"}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
      </button>
    </div>
  );
}
