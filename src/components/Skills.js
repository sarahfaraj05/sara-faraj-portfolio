import { useState } from "react";
import { skills } from "../data";

export default function Skills() {
  const [active, setActive] = useState(0);

  return (
    <div className="skills">
      <h2>Skills</h2>
      <div className="tabs">
        {skills.map((group, index) => (
          <button
            key={group.title}
            className={index === active ? "tab active" : "tab"}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          >
            {group.title}
          </button>
        ))}
      </div>
      <div className="skill-row">
        {skills[active].detail.split(", ").map((skill) => (
          <span className="chip" key={skill}>{skill}</span>
        ))}
      </div>
    </div>
  );
}