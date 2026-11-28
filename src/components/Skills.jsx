
import { useState } from "react";

const availableSkills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Python",
  "Java",
  "C++",
  "C#",
  "SQL",
  "Git",
  "GitHub",
  "Figma",
  "Communication",
  "Teamwork",
];

function Skills({
  skills,
  strengths,
  onAdd,
  onRemove,
  onAddStrength,
  onRemoveStrength,
}) {
  const [customSkill, setCustomSkill] = useState("");
  const [customStrength, setCustomStrength] = useState("");

  function handleAddSkill() {
    onAdd(customSkill.trim());
    setCustomSkill("");
  }

  function handleAddStrength() {
    onAddStrength(customStrength.trim());
    setCustomStrength("");
  }

  return (
    <section className="form-section">
      <h2>Skills</h2>

      <p>Select your skills:</p>

      <div className="skill-options">
        {availableSkills.map((skill) => (
          <button
            type="button"
            key={skill}
            className={
              skills.includes(skill) ? "skill-selected" : "skill-btn"
            }
            onClick={() =>
              skills.includes(skill) ? onRemove(skill) : onAdd(skill)
            }
          >
            {skill}
          </button>
        ))}
      </div>

      <label>Add Another Skill</label>
      <div className="add-skill">
        <input
          value={customSkill}
          onChange={(e) => setCustomSkill(e.target.value)}
          placeholder="Enter a skill"
        />
        <button className="add-btn" onClick={handleAddSkill}>
          Add
        </button>
      </div>

      <h3>Selected Skills</h3>
      <div className="selected-skills">
        {skills.map((skill) => (
          <span key={skill}>
            {skill}
            <button onClick={() => onRemove(skill)}>×</button>
          </span>
        ))}
      </div>

      <hr />

      <h2>Professional Strengths</h2>

      <label>Add a strength</label>
      <div className="add-skill">
        <input
          value={customStrength}
          onChange={(e) => setCustomStrength(e.target.value)}
          placeholder="Example: Problem solving"
        />
        <button className="add-btn" onClick={handleAddStrength}>
          Add
        </button>
      </div>

      <div className="selected-skills">
        {strengths.map((strength) => (
          <span key={strength}>
            {strength}
            <button onClick={() => onRemoveStrength(strength)}>×</button>
          </span>
        ))}
      </div>
    </section>
  );
}

export default Skills;
