function Education({ items, onChange, onAdd, onRemove }) {
  return (
    <section className="form-section">
      <h2>Education</h2>

      {items.map((item, index) => (
        <div className="item-box" key={index}>
          <label>Degree / Qualification</label>
          <input
            value={item.degree}
            onChange={(e) =>
              onChange(index, "degree", e.target.value)
            }
            placeholder="Bachelor of Computer Science"
          />

          <label>University / School</label>
          <input
            value={item.school}
            onChange={(e) =>
              onChange(index, "school", e.target.value)
            }
            placeholder="Institution name"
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

          <button
            className="remove-btn"
            onClick={() => onRemove(index)}
          >
            Remove Education
          </button>
        </div>
      ))}

      <button className="add-btn" onClick={onAdd}>
        + Add Education
      </button>
    </section>
  );
}

export default Education;