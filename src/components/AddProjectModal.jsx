import React, { useState, useEffect } from 'react';
import { IconClose, IconPlus, IconCode, IconLayers } from './Icons';
import { STATUS_OPTIONS } from '../data/projects';

export default function AddProjectModal({ isOpen, onClose, onAddProject }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    fullDescription: '',
    technologies: '',
    status: 'In Progress',
    githubUrl: '',
    liveUrl: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) {
      errs.name = 'Project name is required';
    } else if (formData.name.trim().length < 2) {
      errs.name = 'Project name must be at least 2 characters';
    }

    if (!formData.description.trim()) {
      errs.description = 'Short description is required';
    }

    if (!formData.technologies.trim()) {
      errs.technologies = 'Enter at least one technology (e.g. React, Vite)';
    }

    // URL validations (optional but if provided should start with http/https)
    if (formData.githubUrl.trim() && !/^https?:\/\//i.test(formData.githubUrl.trim())) {
      errs.githubUrl = 'URL must start with http:// or https://';
    }

    if (formData.liveUrl.trim() && !/^https?:\/\//i.test(formData.liveUrl.trim())) {
      errs.liveUrl = 'URL must start with http:// or https://';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field-specific error as user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleQuickAddTech = (tech) => {
    const currentList = formData.technologies
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    if (!currentList.includes(tech)) {
      const updated = currentList.length > 0 ? `${formData.technologies}, ${tech}` : tech;
      setFormData((prev) => ({ ...prev, technologies: updated }));
      if (errors.technologies) {
        setErrors((prev) => ({ ...prev, technologies: '' }));
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      onAddProject(formData);
      // Reset form
      setFormData({
        name: '',
        description: '',
        fullDescription: '',
        technologies: '',
        status: 'In Progress',
        githubUrl: '',
        liveUrl: ''
      });
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const quickTechSuggestions = ['React', 'Vite', 'JavaScript', 'Node.js', 'Python', 'FastAPI', 'SQL', 'MongoDB'];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content modal-form-content animate-scale-up"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-project-title"
      >
        {/* Header */}
        <div className="modal-header">
          <div className="modal-header-brand">
            <div className="brand-icon-wrapper-sm">
              <IconPlus size={18} />
            </div>
            <h2 id="add-project-title" className="modal-title-sm">
              Add New Project
            </h2>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <IconClose size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="modal-body-scroll">
            {/* Project Name */}
            <div className="form-group">
              <label htmlFor="name" className="form-label">
                Project Name <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className={`form-input ${errors.name ? 'input-error' : ''}`}
                placeholder="e.g. AI Documentation Assistant"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            {/* Status */}
            <div className="form-group">
              <label htmlFor="status" className="form-label">
                Project Status <span className="text-danger">*</span>
              </label>
              <select
                id="status"
                name="status"
                className="form-select"
                value={formData.status}
                onChange={handleChange}
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Short Description */}
            <div className="form-group">
              <label htmlFor="description" className="form-label">
                Short Summary <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                id="description"
                name="description"
                className={`form-input ${errors.description ? 'input-error' : ''}`}
                placeholder="A one-line description for the card preview"
                value={formData.description}
                onChange={handleChange}
              />
              {errors.description && <span className="error-message">{errors.description}</span>}
            </div>

            {/* Full Description */}
            <div className="form-group">
              <label htmlFor="fullDescription" className="form-label">
                Detailed Description & Architecture
              </label>
              <textarea
                id="fullDescription"
                name="fullDescription"
                rows="3"
                className="form-textarea"
                placeholder="Deep dive into why this was built, architecture decisions, and key features..."
                value={formData.fullDescription}
                onChange={handleChange}
              ></textarea>
            </div>

            {/* Technologies */}
            <div className="form-group">
              <label htmlFor="technologies" className="form-label">
                Technologies Used <span className="text-danger">*</span>
                <span className="text-muted text-xs"> (comma-separated)</span>
              </label>
              <input
                type="text"
                id="technologies"
                name="technologies"
                className={`form-input ${errors.technologies ? 'input-error' : ''}`}
                placeholder="e.g. React, Vite, CSS, Node.js"
                value={formData.technologies}
                onChange={handleChange}
              />
              {errors.technologies && (
                <span className="error-message">{errors.technologies}</span>
              )}

              {/* Quick Tech Tag Buttons */}
              <div className="quick-tags-container">
                <span className="quick-tag-label">Quick add:</span>
                {quickTechSuggestions.map((tech) => (
                  <button
                    key={tech}
                    type="button"
                    className="quick-tag-btn"
                    onClick={() => handleQuickAddTech(tech)}
                  >
                    + {tech}
                  </button>
                ))}
              </div>
            </div>

            {/* Links Grid */}
            <div className="form-grid-2">
              <div className="form-group">
                <label htmlFor="githubUrl" className="form-label">
                  GitHub Repository URL
                </label>
                <input
                  type="url"
                  id="githubUrl"
                  name="githubUrl"
                  className={`form-input ${errors.githubUrl ? 'input-error' : ''}`}
                  placeholder="https://github.com/username/repo"
                  value={formData.githubUrl}
                  onChange={handleChange}
                />
                {errors.githubUrl && <span className="error-message">{errors.githubUrl}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="liveUrl" className="form-label">
                  Live Demo URL
                </label>
                <input
                  type="url"
                  id="liveUrl"
                  name="liveUrl"
                  className={`form-input ${errors.liveUrl ? 'input-error' : ''}`}
                  placeholder="https://myproject.app"
                  value={formData.liveUrl}
                  onChange={handleChange}
                />
                {errors.liveUrl && <span className="error-message">{errors.liveUrl}</span>}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary btn-with-icon"
              disabled={isSubmitting}
              id="submit-add-project-btn"
            >
              <IconPlus size={18} />
              <span>{isSubmitting ? 'Saving Project...' : 'Save & Track Project'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
