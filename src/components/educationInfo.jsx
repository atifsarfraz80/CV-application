import "../styles/formSteps.css";

export default function EducationInfo({ educationList = [], onChange }) {
  const handleItemChange = (id, field, value) => {
    const updatedList = educationList.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    );
    onChange(updatedList);
  };

  const handleAdd = () => {
    const newItem = {
      id: crypto.randomUUID(),
      institute: "",
      program: "",
      startDate: "",
      endDate: "",
    };
    onChange([...educationList, newItem]);
  };

  const handleRemove = (id) => {
    onChange(educationList.filter((item) => item.id !== id));
  };

  return (
    <div className="step-content">
      <h3>Educational Background</h3>
      {educationList.map((item, index) => (
        <div key={item.id} className="dynamic-entry-card">
          <h4>Education #{index + 1}</h4>
          <div className="form-group">
            <label>Institute Name *</label>
            <input
              type="text"
              value={item.institute || ""}
              onChange={(e) => handleItemChange(item.id, "institute", e.target.value)}
              placeholder="e.g. University of Punjab"
              required
            />
          </div>

          <div className="form-group">
            <label>Program / Degree *</label>
            <input
              type="text"
              value={item.program || ""}
              onChange={(e) => handleItemChange(item.id, "program", e.target.value)}
              placeholder="e.g. BS Computer Science"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Start Date *</label>
              <input
                type="date"
                value={item.startDate || ""}
                onChange={(e) => handleItemChange(item.id, "startDate", e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>End Date *</label>
              <input
                type="date"
                value={item.endDate || ""}
                onChange={(e) => handleItemChange(item.id, "endDate", e.target.value)}
                required
              />
            </div>
          </div>

          {educationList.length > 1 && (
            <button
              type="button"
              className="btn-delete"
              onClick={() => handleRemove(item.id)}
            >
              Remove Education
            </button>
          )}
        </div>
      ))}

      <button type="button" className="btn-secondary" onClick={handleAdd}>
        + Add Another Education
      </button>
    </div>
  );
}