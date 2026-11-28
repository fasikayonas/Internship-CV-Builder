
function Experience({ items, onChange, onAdd, onRemove }) {
  return (
    <section className="form-section">
      <h2>Professional Experience</h2>

      {items.map((item, index) => (
        <div className="item-box" key={index}>
          <label>Job Title</label>
          <input
            value={item.jobTitle}
            onChange={(e) => onChange(index, "jobTitle", e.target.value)}
            placeholder="Web Developer"
          />

          <label>Company Name</label>
          <input
            value={item.company}
            onChange={(e) => onChange(index, "company", e.target.value)}
            placeholder="Company name"
          />

          <label>City</label>
          <input
            value={item.city}
            onChange={(e) => onChange(index, "city", e.target.value)}
            placeholder="City"
          />

          <label>Start Date</label>
          <input
            type="month"
            value={item.startDate}
            onChange={(e) => onChange(index, "startDate", e.target.value)}
          />

          <label>End Date</label>
          <input
            type="month"
            value={item.endDate}
            onChange={(e) => onChange(index, "endDate", e.target.value)}
          />

          <label>Job Description / Responsibilities</label>
          <textarea
            rows="4"
            value={item.description}
            onChange={(e) => onChange(index, "description", e.target.value)}
            placeholder="Describe your responsibilities and achievements..."
          />

          <button className="remove-btn" onClick={() => onRemove(index)}>
            Remove Experience
          </button>
        </div>
      ))}

      <button className="add-btn" onClick={onAdd}>
        + Add Experience
      </button>
    </section>
  );
}

export default Experience;
