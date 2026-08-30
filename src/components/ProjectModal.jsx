import React, { useEffect } from 'react';
import {
  IconClose,
  IconGitHub,
  IconExternalLink,
  IconCalendar,
  IconCode,
  IconLayers
} from './Icons';

export default function ProjectModal({ project, onClose }) {
  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const getStatusBadgeClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return 'status-badge-completed';
      case 'in progress':
        return 'status-badge-progress';
      case 'planned':
        return 'status-badge-planned';
      default:
        return 'status-badge-default';
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content animate-scale-up"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-header-meta">
            <span className={`status-pill ${getStatusBadgeClass(project.status)}`}>
              <span className="status-dot"></span>
              {project.status}
            </span>
            <div className="modal-date">
              <IconCalendar size={14} className="date-icon" />
              <span>Created {project.createdAt || 'Recent'}</span>
            </div>
          </div>

          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close project modal"
            id="modal-close-btn"
          >
            <IconClose size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          <h2 id="modal-project-title" className="modal-title">
            {project.name}
          </h2>

          <div className="modal-section">
            <h4 className="modal-subtitle">
              <IconLayers size={16} className="modal-subtitle-icon" />
              <span>Project Overview & Architecture</span>
            </h4>
            <p className="modal-description-text">
              {project.fullDescription || project.description}
            </p>
          </div>

          <div className="modal-section">
            <h4 className="modal-subtitle">
              <IconCode size={16} className="modal-subtitle-icon" />
              <span>Technologies & Tools</span>
            </h4>
            <div className="modal-tech-stack">
              {project.technologies?.map((tech, idx) => (
                <span key={idx} className="tech-badge tech-badge-lg">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer with External Links */}
        <div className="modal-footer">
          <div className="modal-action-links">
            {project.githubUrl && project.githubUrl !== '#' && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-with-icon"
              >
                <IconGitHub size={18} />
                <span>View on GitHub</span>
              </a>
            )}

            {project.liveUrl && project.liveUrl !== '#' && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-with-icon"
              >
                <IconExternalLink size={18} />
                <span>Open Live Demo</span>
              </a>
            )}
          </div>

          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
