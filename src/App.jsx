
import { useState } from "react";
import "./App.css";

import PersonalInfo from "./components/PersonalInfo";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";

// Empty CV data
const emptyCV = {
  fullName: "",
  headline: "",
  email: "",
  phone: "",
  location: "",
  linkedin: "",
  github: "",
  portfolio: "",
  summary: "",
  objective: "",
  education: [],
  experience: [],
  projects: [],
  skills: [],
  strengths: [],
};

// Sample CV data
const sampleCV = {
  fullName: "FASIKA YONAS",
  headline: "Frontend Developer Intern Applicant",
  email: "yfasikayonas1919@gmail.com",
  phone: "0983838241",
  location: "Debre Berhan, Ethiopia",
  linkedin: "https://www.linkedin.com/in/fasika-yonas-52302b3b4/",
  github: "https://github.com/fasikayonas",
  portfolio: "https://fasikayonasportfolio.netlify.app/",

  summary:
    "Motivated fourth-year Software Engineering student at Debre Berhan University seeking an internship. Interested in building responsive and user-friendly web interfaces using HTML, CSS, JavaScript, and React. Developing programming, debugging, and UI design skills through university projects and independent practice.",

  objective:
    "To gain practical industry experience through an internship, contribute to meaningful software projects, and develop technical and teamwork skills.",

 education: [
  {
    degree: "Bachelor of Science",
    school: "Debre Berhan University",
    field: "Software Engineering",
    startDate: "",
    endDate: "",
  },
],

  experience: [],

  projects: [
    {
      name: "Ethiopian Memory Card Game",
      technologies: "React, JavaScript, CSS",
      description:
        "Developed a memory card game featuring Ethiopian cultural themes. Implemented card selection, score tracking, and game restart functionality using React.",
    },
  ],

  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Python",
    "C++",
    "Java",
    "SQL",
    "Git",
    "GitHub",
    "Figma",
  ],

  strengths: [
    "Problem-solving and debugging",
    "Team collaboration",
    "Willingness to learn",
    "Continuous improvement",
  ],
};

// Reusable collapsible section
function CollapsibleSection({ title, children }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <section className="form-section">
      <button
        type="button"
        className="section-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span>{title}</span>
        <span>{isOpen ? "−" : "+"}</span>
      </button>

      {isOpen && (
        <div className="section-content">
          {children}
        </div>
      )}
    </section>
  );
}

function App() {
  const [cv, setCV] = useState(emptyCV);

  // Controls Edit and Preview mode
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  // Personal information
  function updatePersonalInfo(event) {
    const { name, value } = event.target;

    setCV((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // Education
  function updateEducation(index, field, value) {
    const updated = [...cv.education];

    updated[index] = {
      ...updated[index],
      [field]: value,
    };

    setCV((prev) => ({
      ...prev,
      education: updated,
    }));
  }

  function addEducation() {
    setCV((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
  degree: "",
  school: "",
  field: "",
  startDate: "",
  endDate: "",
},
      ],
    }));
  }

  function removeEducation(index) {
    setCV((prev) => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index),
    }));
  }

  // Work experience
  function updateExperience(index, field, value) {
    const updated = [...cv.experience];

    updated[index] = {
      ...updated[index],
      [field]: value,
    };

    setCV((prev) => ({
      ...prev,
      experience: updated,
    }));
  }

  function addExperience() {
    setCV((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          jobTitle: "",
          company: "",
          city: "",
          startDate: "",
          endDate: "",
          description: "",
        },
      ],
    }));
  }

  function removeExperience(index) {
    setCV((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index),
    }));
  }

  // Academic projects
  function updateProject(index, field, value) {
    const updated = [...cv.projects];

    updated[index] = {
      ...updated[index],
      [field]: value,
    };

    setCV((prev) => ({
      ...prev,
      projects: updated,
    }));
  }

  function addProject() {
    setCV((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          name: "",
          technologies: "",
          description: "",
        },
      ],
    }));
  }

  function removeProject(index) {
    setCV((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index),
    }));
  }

  // Skills
  function addSkill(skill) {
    const newSkill = skill.trim();

    if (newSkill && !cv.skills.includes(newSkill)) {
      setCV((prev) => ({
        ...prev,
        skills: [...prev.skills, newSkill],
      }));
    }
  }

  function removeSkill(skill) {
    setCV((prev) => ({
      ...prev,
      skills: prev.skills.filter((item) => item !== skill),
    }));
  }

  // Professional strengths
  function addStrength(strength) {
    const newStrength = strength.trim();

    if (newStrength) {
      setCV((prev) => ({
        ...prev,
        strengths: [...prev.strengths, newStrength],
      }));
    }
  }

  function removeStrength(index) {
  setCV((prev) => ({
    ...prev,
    strengths: prev.strengths.filter((_, i) => i !== index),
  }));
}

  // Load sample CV
  function loadSample() {
    setCV({
      ...sampleCV,
      education: sampleCV.education.map((item) => ({ ...item })),
      experience: [],
      projects: sampleCV.projects.map((item) => ({ ...item })),
      skills: [...sampleCV.skills],
      strengths: [...sampleCV.strengths],
    });

    setIsPreviewMode(false);
  }

  // Clear CV form
  function clearCV() {
    setCV({
      ...emptyCV,
      education: [],
      experience: [],
      projects: [],
      skills: [],
      strengths: [],
    });

    setIsPreviewMode(false);
  }

  // Print CV or save as PDF
  function downloadCV() {
    window.print();
  }

  return (
    <div className="app">

      {/* HEADER */}

      <header className="app-header no-print">
        <h2>Internship CV Builder</h2>

        <div className="header-buttons">

          {/* Edit / Preview toggle */}
          <button
            onClick={() =>
              setIsPreviewMode((prev) => !prev)
            }
          >
            {isPreviewMode ? "Edit CV" : "Preview CV"}
          </button>

          <button onClick={loadSample}>
            Sample Data
          </button>

          <button onClick={clearCV}>
            Clear
          </button>

          <button onClick={downloadCV}>
            Download CV
          </button>

        </div>
      </header>

      {/* MAIN WORKSPACE */}

      <main
        className={
          isPreviewMode
            ? "workspace preview-only"
            : "workspace"
        }
      >

        {/* LEFT: FORM */}

        {!isPreviewMode && (
          <section className="editor no-print">

            <CollapsibleSection title="Personal Information">
              <PersonalInfo
                data={cv}
                onChange={updatePersonalInfo}
              />
            </CollapsibleSection>

            <CollapsibleSection title="Education">
              <Education
                items={cv.education}
                onChange={updateEducation}
                onAdd={addEducation}
                onRemove={removeEducation}
              />
            </CollapsibleSection>

            <CollapsibleSection title="Academic Projects">
              <Projects
                items={cv.projects}
                onChange={updateProject}
                onAdd={addProject}
                onRemove={removeProject}
              />
            </CollapsibleSection>

            <CollapsibleSection title="Work Experience (Optional)">
              <Experience
                items={cv.experience}
                onChange={updateExperience}
                onAdd={addExperience}
                onRemove={removeExperience}
              />
            </CollapsibleSection>

            <CollapsibleSection title="Skills and Strengths">
              <Skills
  skills={cv.skills}
  strengths={cv.strengths}
  onAddSkill={addSkill}
  onRemoveSkill={removeSkill}
  onAddStrength={addStrength}
  onRemoveStrength={removeStrength}
/>
            </CollapsibleSection>

          </section>
        )}

        {/* RIGHT: LIVE CV PREVIEW */}

        <section className="cv-preview">

          {/* CV heading */}

          <div className="cv-heading">
            <h1>{cv.fullName || "Your Name"}</h1>

            {cv.headline && (
              <h3>{cv.headline}</h3>
            )}
          </div>

          {/* Contact details */}

          <div className="contact-details">
            {cv.location && <p>📍 {cv.location}</p>}
            {cv.phone && <p>☎ {cv.phone}</p>}
            {cv.email && <p>✉ {cv.email}</p>}
            {cv.linkedin && <p>in {cv.linkedin}</p>}
            {cv.github && <p>⌘ {cv.github}</p>}
            {cv.portfolio && <p>🌐 {cv.portfolio}</p>}
          </div>

          {/* Professional summary */}

          {cv.summary && (
            <section className="cv-section">
              <h2>Professional Summary</h2>
              <p>{cv.summary}</p>
            </section>
          )}

          {/* Career objective */}

          {cv.objective && (
            <section className="cv-section">
              <h2>Career Objective</h2>
              <p>{cv.objective}</p>
            </section>
          )}

          {/* Education */}
{cv.education.some(
  (item) => item.degree || item.school || item.field
) && (
  <section className="cv-section">
    <h2>Education</h2>

    {cv.education.map((item, index) => (
      (item.degree || item.school || item.field) && (
        <div className="cv-entry" key={index}>
          <div className="cv-entry-heading">
            <h3>{item.degree}</h3>

            {(item.startDate || item.endDate) && (
              <span className="cv-date">
                {item.startDate}
                {item.endDate && ` - ${item.endDate}`}
              </span>
            )}
          </div>

          {item.field && <p>{item.field}</p>}
          {item.school && <p>{item.school}</p>}
        </div>
      )
    ))}
  </section>
)}

          {/* Academic projects */}

          {cv.projects.some(
            (item) => item.name || item.technologies || item.description
          ) && (
            <section className="cv-section">
              <h2>Academic Projects</h2>

              {cv.projects.map((item, index) => (
                (item.name || item.technologies || item.description) && (
                  <div className="cv-entry" key={index}>
                    {item.name && (
                      <h3>{item.name}</h3>
                    )}

                    {item.technologies && (
                      <p>
                        <strong>Technologies:</strong>{" "}
                        {item.technologies}
                      </p>
                    )}

                    {item.description && (
                      <p>{item.description}</p>
                    )}
                  </div>
                )
              ))}
            </section>
          )}

          {/* Work experience */}
{cv.experience.some(
  (item) => item.jobTitle || item.company || item.description
) && (
  <section className="cv-section">
    <h2>Work Experience</h2>

    {cv.experience.map((item, index) => (
      (item.jobTitle || item.company || item.description) && (
        <div className="cv-entry" key={index}>
          <div className="cv-entry-heading">
            <h3>{item.jobTitle}</h3>

            {(item.startDate || item.endDate) && (
              <span className="cv-date">
                {item.startDate}
                {item.endDate && ` - ${item.endDate}`}
              </span>
            )}
          </div>

          {(item.company || item.city) && (
            <p>
              {item.company}
              {item.city && `, ${item.city}`}
            </p>
          )}

          {item.description && <p>{item.description}</p>}
        </div>
      )
    ))}
  </section>
)}
          {/* Technical skills */}
{cv.skills.length > 0 && (
  <section className="cv-section">
    <h2>Technical Skills</h2>

    <div className="cv-skill-tags">
      {cv.skills.map((skill) => (
        <span key={skill}>{skill}</span>
      ))}
    </div>
  </section>
)}

          {/* Professional strengths */}

          {cv.strengths.length > 0 && (
            <section className="cv-section">
              <h2>Professional Strengths</h2>

              <ul>
                {cv.strengths.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>
          )}

        </section>

      </main>
    </div>
  );
}

export default App;
