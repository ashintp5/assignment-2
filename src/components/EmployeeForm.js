import React, { useState } from 'react';
import './EmployeeForm.css';

const EmployeeForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    location: '',
    salary: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Employee Data:', formData);
    setSubmitted(true);
    setFormData({ name: '', designation: '', location: '', salary: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <h1>Employee Registration Form</h1>
      </div>
      
      {submitted && (
        <div className="success-message">
          Employee details submitted successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="employee-form">
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter employee name"
          />
        </div>

        <div className="form-group">
          <label>Designation</label>
          <input
            type="text"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            required
            placeholder="Enter designation"
          />
        </div>

        <div className="form-group">
          <label>Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            placeholder="Enter work location"
          />
        </div>

        <div className="form-group">
          <label>Salary</label>
          <input
            type="number"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            required
            placeholder="Enter salary"
            min="0"
          />
        </div>

        <button type="submit" className="submit-btn">
          Submit Employee Details
        </button>
      </form>
    </div>
  );
};

export default EmployeeForm;