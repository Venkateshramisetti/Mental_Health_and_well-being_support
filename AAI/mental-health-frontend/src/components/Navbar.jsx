import React, { useState } from 'react';
import '../styles/Components.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <a href="/">MindWell</a>
        </div>
        
        <div className="menu-icon" onClick={toggleMenu}>
          <i className={isOpen ? 'fas fa-times' : 'fas fa-bars'}></i>
        </div>
        
        <ul className={isOpen ? 'nav-menu active' : 'nav-menu'}>
          <li className="nav-item">
            <a href="#home" className="nav-links" onClick={toggleMenu}>
              Home
            </a>
          </li>
          <li className="nav-item">
            <a href="#chatbot" className="nav-links" onClick={toggleMenu}>
              Talk to Us
            </a>
          </li>
          <li className="nav-item">
            <a href="#assessment" className="nav-links" onClick={toggleMenu}>
              Self-Assessment
            </a>
          </li>
          <li className="nav-item">
            <a href="#resources" className="nav-links" onClick={toggleMenu}>
              Resources
            </a>
          </li>
          <li className="nav-item">
            <a href="#appointment" className="nav-links" onClick={toggleMenu}>
              Book Appointment
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;