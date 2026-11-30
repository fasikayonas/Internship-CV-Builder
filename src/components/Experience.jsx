
function Experience({ items, onChange, onAdd, onRemove }) {
  return (
    <section className="form-section">
      <h2>Experience</h2>

      <p className="form-description">
        Add your work, internship, volunteer, or other relevant experience.
        This section is optional for students.
      </p>

      {items.map((item, index) => (
        <div className="item-box" key={index}>
          <h3>Experience {index + 1}</h3>

          <label>Position / Job Title</label>
          <input
            type="text"
            value={item.jobTitle}
            onChange={(e) =>
              onChange(index, "jobTitle", e.target.value)
            }
            placeholder="Example: Frontend Developer Intern"
          />

          <label>Company / Organization</label>
          <input
            type="text"
            value={item.company}
            onChange={(e) =>
              onChange(index, "company", e.target.value)
            }
            placeholder="Company or organization name"
          />

          <label>Location</label>
          <input
            type="text"
            value={item.city}
            onChange={(e) =>
              onChange(index, "city", e.target.value)
            }
            placeholder="City, Country"
          />

          <label>Start Date</label>
          <input
            type="month"
            value={item.startDate}
            onChange={(e) =>
              onChange(index, "startDate", e.target.value)
            }
          />

          <label>End Date</label>
          <input
            type="month"
            value={item.endDate}
            onChange={(e) =>
              onChange(index, "endDate", e.target.value)
            }
          />

          <label>Responsibilities / Achievements</label>
          <textarea
            rows="4"
            value={item.description}
            onChange={(e) =>
              onChange(index, "description", e.target.value)
            }
            placeholder="Describe your responsibilities, contributions, or achievements..."
          />

          <button
            type="button"
            className="remove-btn"
            onClick={() => onRemove(index)}
          >
            Remove Experience
          </button>
        </div>
      ))}

      <button
        type="button"
        className="add-btn"
        onClick={onAdd}
      >
        + Add Experience
      </button>
    </section>
  );
}

export default Experience;
