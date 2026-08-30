import React from 'react';
import { IconSearch, IconClose } from './Icons';
import { AVAILABLE_TECHNOLOGIES, STATUS_OPTIONS } from '../data/projects';

export default function ProjectFilters({
  searchQuery,
  setSearchQuery,
  selectedTech,
  setSelectedTech,
  selectedStatus,
  setSelectedStatus,
  totalResults,
  totalProjects,
  onResetFilters
}) {
  const isFiltered = searchQuery !== '' || selectedTech !== 'All' || selectedStatus !== 'All';

  return (
    <div className="filters-container">
      {/* Search and Quick Actions Bar */}
      <div className="filters-top-bar">
        <div className="search-input-wrapper">
          <IconSearch size={18} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search projects by name, description, tech stack..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            id="project-search-input"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
            >
              <IconClose size={16} />
            </button>
          )}
        </div>

        {/* Status Filter Tabs */}
        <div className="status-filter-pills">
          {['All', ...STATUS_OPTIONS].map((status) => (
            <button
              key={status}
              type="button"
              className={`status-pill-btn ${selectedStatus === status ? 'active' : ''}`}
              onClick={() => setSelectedStatus(status)}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Technology Chips Filter Bar */}
      <div className="tech-filter-bar">
        <span className="tech-filter-label">Tech Stack:</span>
        <div className="tech-chips-scroll">
          {AVAILABLE_TECHNOLOGIES.map((tech) => (
            <button
              key={tech}
              type="button"
              className={`tech-chip-btn ${selectedTech === tech ? 'active' : ''}`}
              onClick={() => setSelectedTech(tech)}
            >
              {tech}
            </button>
          ))}
        </div>
      </div>

      {/* Results Summary & Reset Action */}
      <div className="filters-meta">
        <span className="results-count">
          Showing <strong>{totalResults}</strong> of {totalProjects} projects
        </span>
        {isFiltered && (
          <button
            type="button"
            className="btn-link text-xs"
            onClick={onResetFilters}
          >
            Clear all filters
          </button>
        )}
      </div>
    </div>
  );
}
