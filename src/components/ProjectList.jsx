import React from 'react';
import ProjectCard from './ProjectCard';
import { IconLayers, IconPlus } from './Icons';

export default function ProjectList({
  projects,
  onSelectProject,
  onDeleteProject,
  onOpenAddModal,
  onResetProjects,
  isFiltered,
  onResetFilters
}) {
  if (projects.length === 0) {
    return (
      <div className="empty-state-card">
        <div className="empty-icon-circle">
          <IconLayers size={36} className="empty-icon" />
        </div>
        <h3 className="empty-title">
          {isFiltered ? 'No matching projects found' : 'No projects in your tracker'}
        </h3>
        <p className="empty-desc">
          {isFiltered
            ? 'Try adjusting your search terms, changing the technology filter, or clearing your current filters.'
            : 'Get started by creating your first developer project or restore the initial sample showcase.'}
        </p>
        <div className="empty-actions">
          {isFiltered ? (
            <button
              type="button"
              className="btn btn-secondary btn-with-icon"
              onClick={onResetFilters}
            >
              <span>Clear Active Filters</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                className="btn btn-primary btn-with-icon"
                onClick={onOpenAddModal}
              >
                <IconPlus size={18} />
                <span>Add New Project</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onResetProjects}
              >
                Restore Sample Projects
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="projects-grid">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onSelectProject={onSelectProject}
          onDeleteProject={onDeleteProject}
        />
      ))}
    </div>
  );
}
