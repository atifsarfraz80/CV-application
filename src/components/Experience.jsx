import "../styles/formSteps.css";

export default function ExperienceInfo({ experienceList = [], onChange }) {
  const handleItemChange = (id, field, value) => {
    const updatedList = experienceList.map((item) =>
      item.id === id ? { ...item, [field]: value } : item,
    );
    onChange(updatedList);
  };

  const handleAdd = () => {
    const newItem = {
      id: crypto.randomUUID(),
      company: "",
      role: "",
      startDate: "",
      endDate: "",
    };
    onChange([...experienceList, newItem]);
  };

  const handleRemove = (id) => {
    onChange(experienceList.filter((item) => item.id !== id));
  };

  return (
    <div className="step-content">
      <h3>Work Experience</h3>
      {experienceList.map((item, index) => (
        <div key={item.id} className="dynamic-entry-card">
          <h4>Experience #{index + 1}</h4>

          <div className="form-group">
            <label>Company Name *</label>
            <input
              type="text"
              value={item.company || ""}
              onChange={(e) =>
                handleItemChange(item.id, "company", e.target.value)
              }
              placeholder="e.g. Acme Corp"
              required
            />
          </div>

          <div className="form-group">
            <label>Role / Position *</label>
            <input
              type="text"
              value={item.role || ""}
              onChange={(e) =>
                handleItemChange(item.id, "role", e.target.value)
              }
              placeholder="e.g. Frontend Developer"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Start Date *</label>
              <input
                type="date"
                value={item.startDate || ""}
                onChange={(e) =>
                  handleItemChange(item.id, "startDate", e.target.value)
                }
                required
              />
            </div>
            <div className="form-group">
              <label>End Date *</label>
              <input
                type="date"
                value={item.endDate || ""}
                onChange={(e) =>
                  handleItemChange(item.id, "endDate", e.target.value)
                }
                required
              />
            </div>
          </div>

          {experienceList.length > 1 && (
            <button
              type="button"
              className="btn-delete"
              onClick={() => handleRemove(item.id)}
            >
              Remove Experience
            </button>
          )}
        </div>
      ))}

      <button type="button" className="btn-secondary" onClick={handleAdd}>
        + Add Another Experience
      </button>
    </div>
  );
}
