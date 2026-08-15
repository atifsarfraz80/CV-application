import "../styles/formSteps.css";

export default function GeneralInfo({ data = {}, onChange }) {
  const handleChange = (e) => {
    const { name, value } = e.target; 
    onChange({
      ...data,
      [name]: value,
    });
  };

  return (
    <div className="step-content">
      <h3>Personal Details</h3>
      <div className="form-group">
        <label htmlFor="firstName">First Name *</label>
        <input
          id="firstName"
          type="text"
          name="firstName"
          value={data.firstName || ""}
          onChange={handleChange}
          placeholder="John"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="lastName">Last Name *</label>
        <input
          id="lastName"
          type="text"
          name="lastName"
          value={data.lastName || ""}
          onChange={handleChange}
          placeholder="Doe"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email *</label>
        <input
          id="email"
          type="email"
          name="email"
          value={data.email || ""}
          onChange={handleChange}
          placeholder="john.doe@example.com"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="phone">Phone Number *</label>
        <input
          id="phone"
          type="tel"
          name="phone"
          value={data.phone || ""}
          onChange={handleChange}
          placeholder="+1 234 567 890"
          required
        />
      </div>
    </div>
  );
}