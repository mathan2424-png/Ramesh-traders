import React, { useState } from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [submitStatus, setSubmitStatus] = useState({ loading: false, message: '', type: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitStatus({ loading: true, message: '', type: '' });

        try {
            // Original fetch logic
            const response = await fetch('/mail.php', {
                method: 'POST',
                body: new FormData(e.target)
            });

            if (response.ok) {
                const data = await response.text();
                setSubmitStatus({ loading: false, message: data || 'Message sent successfully!', type: 'success' });
                setFormData({ name: '', email: '', phone: '', message: '' });
            } else {
                throw new Error('Failed to send message');
            }
        } catch (error) {
            setSubmitStatus({ 
                loading: false, 
                message: 'Sorry, there was an error sending your message. Please try again.', 
                type: 'error' 
            });
        }

        setTimeout(() => {
            setSubmitStatus({ loading: false, message: '', type: '' });
        }, 5000);
    };

    return (
        <section id="contact" className="contact">
            <div className="container">
                <div className="contact-content">
                    <div className="contact-info scroll-reveal">
                        <h2>Let's Work<br />Together</h2>
                        <p>Have a question, partnership inquiry, or want to place an order? We're here to help.</p>

                        <h3 className="contact-section-title">Contact Information</h3>

                        <div className="contact-item">
                            <div className="contact-icon">
                                <i className="far fa-map-marker-alt"></i>
                            </div>
                            <div className="contact-details">
                                <strong>RAMESH TRADERS 442, A.V.G. COMPLEX, RANGAI GOWDER STREET.</strong>
                                COIMBATORE - 641001
                            </div>
                        </div>

                        <div className="contact-item">
                            <div className="contact-icon">
                                <i className="far fa-phone-alt"></i>
                            </div>
                            <div className="contact-details">
                                <strong>PH : 7550223510,11,12,13</strong>
                                Call us anytime
                            </div>
                        </div>


                        <div className="contact-item">
                            <div className="contact-icon">
                                <i className="fa fa-clock"></i>
                            </div>
                            <div className="contact-details">
                                <strong>Mon–Sun, 9 AM to 9 PM</strong>
                                Open 7 Days a Week
                            </div>
                        </div>
                    </div>

                    <div className="mobile-frame-container scroll-reveal">
                        <div className="mobile-frame">
                            <div className="mobile-header">
                                <div className="mobile-notch"></div>
                                <div className="mobile-speaker"></div>
                            </div>
                            <div className="mobile-screen">
                                <div className="contact-form">
                                    <h3>Send Us a Message</h3>

                                    <form id="contactForm" onSubmit={handleSubmit}>
                                        <div className="form-content">
                                            <div className="form-group">
                                                <label htmlFor="name">Name *</label>
                                                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Your name" required />
                                            </div>

                                            <div className="form-group">
                                                <label htmlFor="email">Email *</label>
                                                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your email" required />
                                            </div>

                                            <div className="form-group">
                                                <label htmlFor="phone">Phone</label>
                                                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="Your phone number" />
                                            </div>

                                            <div className="form-group">
                                                <label htmlFor="message">Message *</label>
                                                <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows="3" placeholder="Your message" required></textarea>
                                            </div>

                                            <div className="form-buttons">
                                                <button type="submit" className="form-btn primary" disabled={submitStatus.loading}>
                                                    <span>{submitStatus.loading ? '⏳ Sending...' : '📤 Send Message'}</span>
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                    {submitStatus.message && (
                                        <div className={`form-message ${submitStatus.type}`}>
                                            {submitStatus.message}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
