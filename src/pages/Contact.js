// src/pages/Contact.js
import React, { useState } from 'react';
import './Contact.css';
import telp from './contact/telp.png';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
    contacts.push({
      ...formData,
      id: Date.now(),
      date: new Date().toISOString()
    });
    localStorage.setItem('contacts', JSON.stringify(contacts));
    
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact">
      <div className="container">
        <h1 className="contact-title">CONTACT</h1>
        
        {/* Form Container - FULL WIDTH */}
        <div className="contact-form-container">
          <form onSubmit={handleSubmit} className="contact-form">
            {/* Name - FULL WIDTH */}
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="form-input"
            />
            
            {/* Email - FULL WIDTH */}
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="form-input"
            />
            
            {/* Message dan Gambar - BERDAMPINGAN dalam container FULL WIDTH */}
            <div className="message-with-image">
              <textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                required
                className="form-textarea"
              ></textarea>
              
              {/* Gambar telepon di samping Message */}
              <div className="contact-image">
                <img 
                  src={telp} 
                  alt="Contact Phone" 
                />
              </div>
            </div>
            
            <button type="submit" className="send-btn">SEND</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;