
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
  "Problem Solving",
  "Communication",
  "Teamwork",
];

function Skills({
  skills,
  strengths,
  onAddSkill,
  onRemoveSkill,
  onAddStrength,
  onRemoveStrength,
}) {
  const [customSkill, setCustomSkill] = useState("");
  const [customStrength, setCustomStrength] = useState("");

  function handleAddSkill() {
    const newSkill = customSkill.trim();

    if (newSkill && !skills.includes(newSkill)) {
      onAddSkill(newSkill);
      setCustomSkill("");
    }
  }

  function handleAddStrength() {
    const newStrength = customStrength.trim();

    if (newStrength && !strengths.includes(newStrength)) {
      onAddStrength(newStrength);
      setCustomStrength("");
    }
  }

  return (
    <section className="form-section">
      <h2>Technical and Professional Skills</h2>

      <p className="form-description">
        Select the technical skills you have learned or add your own.
      </p>

      <div className="skill-options">
        {availableSkills.map((skill) => (
          <button
            type="button"
            key={skill}
            className={
              skills.includes(skill)
                ? "skill-selected"
                : "skill-btn"
            }
            onClick={() =>
              skills.includes(skill)
                ? onRemoveSkill(skill)
                : onAddSkill(skill)
            }
          >
            {skill}
          </button>
        ))}
      </div>

      <label>Add Another Skill</label>

      <div className="add-skill">
        <input
          type="text"
          value={customSkill}
          onChange={(e) => setCustomSkill(e.target.value)}
          placeholder="Example: TypeScript"
        />

        <button
          type="button"
          className="add-btn"
          onClick={handleAddSkill}
        >
          Add
        </button>
      </div>

      <h3>Selected Skills</h3>

      <div className="selected-skills">
        {skills.map((skill) => (
          <span key={skill}>
            {skill}
            <button
              type="button"
              onClick={() => onRemoveSkill(skill)}
              aria-label={`Remove ${skill}`}
            >
              ×
            </button>
          </span>
        ))}
      </div>

      <hr />

      <h2>Professional Strengths</h2>

      <p className="form-description">
        Add personal and teamwork qualities that are relevant to an internship.
      </p>

      <label>Add a Strength</label>

      <div className="add-skill">
        <input
          type="text"
          value={customStrength}
          onChange={(e) => setCustomStrength(e.target.value)}
          placeholder="Example: Problem-solving"
        />

        <button
          type="button"
          className="add-btn"
          onClick={handleAddStrength}
        >
          Add
        </button>
      </div>

      <h3>Selected Strengths</h3>

      <div className="selected-skills">
        {strengths.map((strength, index) => (
          <span key={`${strength}-${index}`}>
            {strength}
            <button
              type="button"
              onClick={() => onRemoveStrength(index)}
              aria-label={`Remove ${strength}`}
            >
              ×
            </button>
          </span>
        ))}
      </div>
    </section>
  );
}

export default Skills;
