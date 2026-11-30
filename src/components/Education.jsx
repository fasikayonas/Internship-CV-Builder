
function Education({ items, onChange, onAdd, onRemove }) {
  return (
    <section className="form-section">
      <h2>Education</h2>

      <p className="form-description">
        Add your university, college, or other relevant education.
      </p>

      {items.map((item, index) => (
        <div className="item-box" key={index}>
          <h3>Education {index + 1}</h3>

          <label>University / College / School</label>
          <input
            type="text"
            value={item.school}
            onChange={(e) =>
              onChange(index, "school", e.target.value)
            }
            placeholder="Example: Debre Berhan University"
          />

          <label>Degree / Qualification</label>
          <input
            type="text"
            value={item.degree}
            onChange={(e) =>
              onChange(index, "degree", e.target.value)
            }
            placeholder="Example: Bachelor of Science (BSc)"
          />

          <label>Field of Study</label>
          <input
            type="text"
            value={item.field}
            onChange={(e) =>
              onChange(index, "field", e.target.value)
            }
            placeholder="Example: Software Engineering"
          />

          <label>Start Date</label>
          <input
            type="month"
            value={item.startDate}
            onChange={(e) =>
              onChange(index, "startDate", e.target.value)
            }
          />

          <label>
            Expected Graduation Date / End Date
          </label>
          <input
            type="month"
            value={item.endDate}
            onChange={(e) =>
              onChange(index, "endDate", e.target.value)
            }
          />

          <button
            type="button"
            className="remove-btn"
            onClick={() => onRemove(index)}
          >
            Remove Education
          </button>
        </div>
      ))}

      <button
        type="button"
        className="add-btn"
        onClick={onAdd}
      >
        + Add Education
      </button>
    </section>
  );
}

export default Education;
