import React, { useState } from 'react';
import { IconSend, IconCheck, IconGitHub } from './Icons';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) {
      errs.name = 'Please enter your name';
    }
    if (!formData.email.trim()) {
      errs.email = 'Please enter your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) {
      errs.message = 'Please provide a message or question';
    } else if (formData.message.trim().length < 5) {
      errs.message = 'Message must be at least 5 characters';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSending(true);
    // Simulate instantaneous client-side processing
    setTimeout(() => {
      setIsSending(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 400);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Get in Touch</span>
          <h2 className="section-title">
            Connect & <span className="gradient-text">Collaborate</span>
          </h2>
          <p className="section-subtitle">
            Have questions about DevTrack or want to discuss project collaborations?
            Send a message below.
          </p>
        </div>

        <div className="contact-card-container">
          {/* Left Column: Contact info & quick cards */}
          <div className="contact-info-col">
            <h3 className="contact-info-title">Let's build something extraordinary</h3>
            <p className="contact-info-desc">
              Whether you are exploring code architecture, collaborating on an open source project,
              or running a Git & GitHub training workshop, DevTrack is built to empower creators.
            </p>

            <div className="contact-badges-list">
              <div className="contact-badge-item">
                <div className="badge-icon-wrap">
                  <IconGitHub size={18} />
                </div>
                <div>
                  <div className="badge-title">Open Source Repo</div>
                  <div className="badge-sub">github.com/example/devtrack</div>
                </div>
              </div>

              <div className="contact-badge-item">
                <div className="badge-icon-wrap">
                  <IconSend size={18} />
                </div>
                <div>
                  <div className="badge-title">Direct Inquiries</div>
                  <div className="badge-sub">developer@devtrack.example</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form or Success Card */}
          <div className="contact-form-col">
            {isSubmitted ? (
              <div className="contact-success-box animate-scale-up">
                <div className="success-icon-wrap">
                  <IconCheck size={32} className="text-green" />
                </div>
                <h3 className="success-title">Message Sent Successfully!</h3>
                <p className="success-desc">
                  Thanks! Your message has been received.
                </p>
                <button
                  type="button"
                  className="btn btn-secondary mt-4"
                  onClick={() => setIsSubmitted(false)}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">
                    Your Name <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    className={`form-input ${errors.name ? 'input-error' : ''}`}
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && <span className="error-message">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email" className="form-label">
                    Email Address <span className="text-danger">*</span>
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    className={`form-input ${errors.email ? 'input-error' : ''}`}
                    placeholder="jane@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message" className="form-label">
                    Your Message <span className="text-danger">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    className={`form-textarea ${errors.message ? 'input-error' : ''}`}
                    placeholder="Tell me about your project, idea, or questions..."
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                  {errors.message && <span className="error-message">{errors.message}</span>}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-with-icon w-full"
                  disabled={isSending}
                  id="contact-submit-btn"
                >
                  <IconSend size={18} />
                  <span>{isSending ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
