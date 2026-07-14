import React from 'react';
import { Link } from 'react-router-dom';
import { FiHome, FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-icon-footer"><FiHome /></div>
              <span>Vidarbha<strong>Realty</strong></span>
            </div>
            <p>Your trusted platform for buying, selling, and exploring properties across the Vidarbha region of Maharashtra.</p>
            <div className="footer-contact">
              <span><FiMapPin /> Nagpur, Maharashtra, India</span>
              <span><FiPhone /> +91 9876 543 210</span>
              <span><FiMail /> info@vidarbharealty.com</span>
            </div>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <Link to="/properties">All Properties</Link>
            <Link to="/properties?city=Nagpur">Nagpur</Link>
            <Link to="/properties?city=Amravati">Amravati</Link>
            <Link to="/properties?city=Yavatmal">Yavatmal</Link>
            <Link to="/properties?city=Akola">Akola</Link>
            <Link to="/properties?city=Washim">Washim</Link>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <Link to="/about">About Us</Link>
            <Link to="/services">Services</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/terms">Terms & Conditions</Link>
            <Link to="/admin/login">Admin Panel</Link>
          </div>

          <div className="footer-col">
            <h4>Property Types</h4>
            <Link to="/properties?propertyType=House">Houses</Link>
            <Link to="/properties?propertyType=Flat">Flats</Link>
            <Link to="/properties?propertyType=Plot">Plots</Link>
            <Link to="/properties?propertyType=Villa">Villas</Link>
            <Link to="/properties?propertyType=Shop">Commercial Shops</Link>
            <Link to="/properties?propertyType=Farm Land">Farm Lands</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} VidarbhaRealty. All rights reserved.</p>
          <p>Made with ❤️ for Vidarbha</p>
        </div>
      </div>
    </footer>
  );
}
