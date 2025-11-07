// src/components/Footer.js - Tetap sama
import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-links">
          <Link to="/about">ABOUT</Link>
          <Link to="/contact">CONTACT</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/terms">TERMS</Link>
        </div>
        <div className="footer-copyright">
          <p>&copy; 2024 FASHION. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;