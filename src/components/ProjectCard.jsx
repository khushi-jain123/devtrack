import React, { useState } from 'react';
import {
  IconGitHub,
  IconExternalLink,
  IconTrash,
  IconCalendar,
  IconCheck,
  IconClose
} from './Icons';

export default function ProjectCard({ project, onSelectProject, onDeleteProject }) {
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);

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

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    setShowConfirmDelete(true);
  };

  const handleConfirmDelete = (e) => {
    e.stopPropagation();
    onDeleteProject(project.id);
    setShowConfirmDelete(false);
  };

  const handleCancelDelete = (e) => {
    e.stopPropagation();
    setShowConfirmDelete(false);
  };

  return (
    <div
      className="project-card"
      onClick={() => onSelectProject(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectProject(project);
        }
      }}
    >
      {/* Top Header with Status & Delete */}
      <div className="card-top-row">
        <span className={`status-pill ${getStatusBadgeClass(project.status)}`}>
          <span className="status-dot"></span>
          {project.status}
        </span>

        <div className="card-top-actions">
          {showConfirmDelete ? (
            <div className="confirm-delete-group" onClick={(e) => e.stopPropagation()}>
              <span className="confirm-text">Delete?</span>
              <button
                type="button"
                className="btn-icon btn-icon-danger"
                onClick={handleConfirmDelete}
                title="Confirm delete"
                aria-label="Confirm delete"
              >
                <IconCheck size={15} />
              </button>
              <button
                type="button"
                className="btn-icon btn-icon-muted"
                onClick={handleCancelDelete}
                title="Cancel"
                aria-label="Cancel delete"
              >
                <IconClose size={15} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn-icon-delete"
              onClick={handleDeleteClick}
              title="Delete project"
              aria-label={`Delete ${project.name}`}
            >
              <IconTrash size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Project Title & Short Description */}
      <div className="card-main-content">
        <h3 className="project-title">{project.name}</h3>
        <p className="project-desc">{project.description}</p>
      </div>

      {/* Tech Stack Pills */}
      <div className="card-tech-stack">
        {project.technologies?.map((tech, index) => (
          <span key={index} className="tech-badge">
            {tech}
          </span>
        ))}
      </div>

      {/* Footer Info & Action Links */}
      <div className="card-footer">
        <div className="card-date">
          <IconCalendar size={14} className="date-icon" />
          <span>{project.createdAt || 'Recent'}</span>
        </div>

        <div className="card-links" onClick={(e) => e.stopPropagation()}>
          {project.githubUrl && project.githubUrl !== '#' && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-icon-btn"
              title="View GitHub Repository"
              aria-label="GitHub Repository"
            >
              <IconGitHub size={17} />
            </a>
          )}
          {project.liveUrl && project.liveUrl !== '#' && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-icon-btn live-btn"
              title="View Live Demo"
              aria-label="Live Demo"
            >
              <IconExternalLink size={17} />
            </a>
          )}
          <button
            type="button"
            className="btn-details-link"
            onClick={(e) => {
              e.stopPropagation();
              onSelectProject(project);
            }}
          >
            Details →
          </button>
        </div>
      </div>
    </div>
  );
}
