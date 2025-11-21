import React, { useState } from 'react';
// import '../styles/ContactForm.css'; // Importing the CSS

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    details: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Your submit logic
  };

  return (
    <div className="form-background">
      <div className="form-container">
        <h2 className="form-title">Contact Us</h2>
        <form onSubmit={handleSubmit} className="form-content">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
          />
          <textarea
            name="details"
            placeholder="Additional Details"
            value={formData.details}
            onChange={handleChange}
            rows={4}
          ></textarea>

          <button type="submit" className="talk-button">🚀 Talk Now</button>
        </form>
        <p className="phone-number">📞 +91 70422 97604</p>
      </div>
    </div>
  );
};

export default ContactForm;
