import '../styles/sideBar.css';

export default function Sidebar({
  cvList,
  activeCvId,
  onPreviewCv,
  onEditCv,
  onDeleteCv,
}) {
  if (cvList.length === 0) {
    return null;
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Your Resumes</h2>
        <span className="cv-count">{cvList.length}</span>
      </div>

      <div className="cv-list">
        {cvList.map((cv, index) => {
          const isActive = cv.id === activeCvId;
          const candidateName =
            cv.general.firstName || cv.general.lastName
              ? `${cv.general.firstName} ${cv.general.lastName}`.trim()
              : `Resume #${index + 1}`;

          return (
            <div
              key={cv.id}
              className={`cv-card-item ${isActive ? 'active-preview' : ''}`}
            >
              <div className="cv-info">
                <h3>{candidateName}</h3>
                <p>{cv.general.email || 'No email provided'}</p>
              </div>

              <div className="cv-actions">
                <button
                  type="button"
                  className="btn-action btn-preview"
                  onClick={() => onPreviewCv(cv.id)}
                >
                  Preview
                </button>
                <button
                  type="button"
                  className="btn-action btn-edit"
                  onClick={() => onEditCv(cv.id)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn-action btn-delete-item"
                  onClick={() => onDeleteCv(cv.id)}
                >
                  ✕
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}