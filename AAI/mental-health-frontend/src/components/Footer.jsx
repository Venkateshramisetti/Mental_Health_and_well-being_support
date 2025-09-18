import React from 'react';
import '../styles/Components.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Emergency Contacts</h3>
          <ul>
            <li><strong>National Suicide Prevention Lifeline:</strong> 988 or 1-800-273-8255</li>
            <li><strong>Crisis Text Line:</strong> Text HOME to 741741</li>
            <li><strong>Campus Counseling Center:</strong> (555) 123-4567</li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#chatbot">Talk to Us</a></li>
            <li><a href="#assessment">Self-Assessment</a></li>
            <li><a href="#resources">Resources</a></li>
            <li><a href="#appointment">Book Appointment</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Connect With Us</h3>
          <div className="social-icons">
            <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
            <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
            <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
            <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} MindWell. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;