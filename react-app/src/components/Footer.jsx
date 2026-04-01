import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <div className="footer-brand-logo">
                            <img src="/assets/img/logos/14.jpg" alt="Ramesh Trader" />
                        </div>
                        <p className="footer-description">Your trusted wholesale partner for over 100 years, now powered by cutting-edge mobile technology.</p>
                    </div>

                    <div className="footer-section">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="/#home">Home</a></li>
                            <li><a href="/#about">About Us</a></li>
                            <li><a href="/#services">Services</a></li>
                            <li><a href="/#testimonials">Testimonials</a></li>
                            <li><a href="/#contact">Contact Us</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h3>Our Apps</h3>
                        <ul>
                            <li><a href="#">Wholesaler App</a></li>
                            <li><a href="#">Lineman App</a></li>
                            <li><a href="#">Delivery App</a></li>
                            <li><a href="#">Support Center</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h3>Contact Info</h3>
                        <ul className="footer-contact-list">
                            <li><i className="fas fa-map-marker-alt"></i>COIMBATORE - 641001</li>
                            <li><i className="fas fa-phone-alt"></i>PH : 7550223510,11,12,13</li>
                            <li><i className="fas fa-clock"></i>Mon-Sun: 9 AM - 9 PM</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <div className="footer-legal-links">
                        <Link to="/privacy-policy">Privacy Policy</Link>
                        <Link to="/terms-conditions">Terms & Conditions</Link>
                        <Link to="/shipping-policy">Shipping Policy</Link>
                        <Link to="/cancellation-refunds">Cancellation and Refunds</Link>
                        <a href="/#contact">Contact Us</a>
                    </div>
                    <p>&copy; 2026 Ramesh Traders. All rights reserved. | Developed by <a href="https://www.oceansoftwares.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>Ocean Softwares</a></p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
