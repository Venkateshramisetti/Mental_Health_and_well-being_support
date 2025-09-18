import React, { useState } from 'react';
import '../styles/Components.css';

const AppointmentForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    concernType: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, this would send data to a backend
    // For now, just show success message
    setSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      date: '',
      time: '',
      concernType: ''
    });
    setSubmitted(false);
  };

  return (
    <div className="appointment-container">
      {!submitted ? (
        <form className="appointment-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="date">Preferred Date</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="time">Preferred Time</label>
            <input
              type="time"
              id="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="concernType">Type of Concern</label>
            <select
              id="concernType"
              name="concernType"
              value={formData.concernType}
              onChange={handleChange}
              required
            >
              <option value="">Select a concern</option>
              <option value="stress">Stress</option>
              <option value="anxiety">Anxiety</option>
              <option value="depression">Depression</option>
              <option value="relationships">Relationship Issues</option>
              <option value="academic">Academic Pressure</option>
              <option value="other">Other</option>
            </select>
          </div>

          <button type="submit" className="btn-primary">Request Appointment</button>
        </form>
      ) : (
        <div className="appointment-success">
          <h3>Appointment Request Submitted!</h3>
          <p>Thank you for reaching out. We'll contact you shortly to confirm your appointment.</p>
          <button onClick={resetForm} className="btn-secondary">Book Another Appointment</button>
        </div>
      )}
    </div>
  );
};

export default AppointmentForm;