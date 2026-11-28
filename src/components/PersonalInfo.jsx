
function PersonalInfo({ data, onChange }) {
  return (
    <section className="form-section">
      <h2>Personal Information</h2>

      <label>Full Name</label>
      <input name="fullName" value={data.fullName} onChange={onChange} placeholder="Your full name" />

      <label>Email</label>
      <input name="email" type="email" value={data.email} onChange={onChange} placeholder="Your email" />

      <label>Phone</label>
      <input name="phone" value={data.phone} onChange={onChange} placeholder="Phone number" />

      <label>Location</label>
      <input name="location" value={data.location} onChange={onChange} placeholder="City, Country" />

      <label>LinkedIn</label>
      <input name="linkedin" value={data.linkedin} onChange={onChange} placeholder="LinkedIn profile" />

      <label>GitHub</label>
      <input name="github" value={data.github} onChange={onChange} placeholder="GitHub profile" />

      <label>Portfolio</label>
      <input name="portfolio" value={data.portfolio} onChange={onChange} placeholder="Portfolio website" />

      <label>Professional Summary / Description</label>
      <textarea name="summary" value={data.summary} onChange={onChange} placeholder="Write a short introduction about yourself..." rows="5" />

      <label>Career Objective</label>
      <textarea name="objective" value={data.objective} onChange={onChange} placeholder="What are your career goals?" rows="4" />
    </section>
  );
}

export default PersonalInfo;
