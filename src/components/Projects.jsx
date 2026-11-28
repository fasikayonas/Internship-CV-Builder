
function Projects({ items, onChange, onAdd, onRemove }) {
  return (
    <div className="projects-form">
      {items.map((project, index) => (
        <div className="project-card" key={index}>
          <h3>Project {index + 1}</h3>

          <label>Project Name</label>
          <input
            type="text"
            value={project.name}
            onChange={(e) =>
              onChange(index, "name", e.target.value)
            }
            placeholder="Enter project name"
          />

          <label>Technologies Used</label>
          <input
            type="text"
            value={project.technologies}
            onChange={(e) =>
              onChange(index, "technologies", e.target.value)
            }
            placeholder="Example: React, JavaScript, CSS"
          />

          <label>Project Description</label>
          <textarea
            value={project.description}
            onChange={(e) =>
              onChange(index, "description", e.target.value)
            }
            placeholder="Explain what the project does and what you contributed"
          />

          <button
            type="button"
            onClick={() => onRemove(index)}
          >
            Remove Project
          </button>
        </div>
      ))}

      <button type="button" onClick={onAdd}>
        + Add Project
      </button>
    </div>
  );
}

export default Projects;
