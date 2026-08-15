import "../styles/cvPreview.css";

export default function CvPreview({ cv, onClose }) {
  if (!cv) return null;

  return (
    <div className="cv-preview-container">
      <div className="cv-preview-toolbar">
        <button
          type="button"
          className="btn-close-preview"
          onClick={onClose}
          title="Close Preview"
        >
          ✕ Close Preview
        </button>
      </div>

      <div className="cv-sheet">
        <header className="cv-header">
          <h1>
            {cv.general.firstName} {cv.general.lastName}
          </h1>
          <div className="cv-contact-info">
            {cv.general.email && <span>📧 {cv.general.email}</span>}
            {cv.general.phone && <span>📞 {cv.general.phone}</span>}
          </div>
        </header>
        <hr className="cv-divider" />

        {cv.education && cv.education.length > 0 && (
          <section className="cv-section">
            <h2>Education</h2>
            <div className="cv-items-list">
              {cv.education.map((edu) => (
                <div key={edu.id} className="cv-item">
                  <div className="cv-item-header">
                    <h3>{edu.institute}</h3>
                    <span className="cv-dates">
                      {edu.startDate} – {edu.endDate}
                    </span>
                  </div>
                  <p className="cv-subheading">{edu.program}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {cv.experience && cv.experience.length > 0 && (
          <section className="cv-section">
            <h2>Work Experience</h2>
            <div className="cv-items-list">
              {cv.experience.map((exp) => (
                <div key={exp.id} className="cv-item">
                  <div className="cv-item-header">
                    <h3>{exp.company}</h3>
                    <span className="cv-dates">
                      {exp.startDate} – {exp.endDate}
                    </span>
                  </div>
                  <p className="cv-subheading">{exp.role}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
