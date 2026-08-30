import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import ProjectFilters from './components/ProjectFilters';
import ProjectList from './components/ProjectList';
import ProjectModal from './components/ProjectModal';
import AddProjectModal from './components/AddProjectModal';
import GitWorkflow from './components/GitWorkflow';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useProjects } from './hooks/useProjects';
import { IconCheck, IconClose } from './components/Icons';

export default function App() {
  const {
    projects,
    filteredProjects,
    searchQuery,
    setSearchQuery,
    selectedTech,
    setSelectedTech,
    selectedStatus,
    setSelectedStatus,
    stats,
    addProject,
    deleteProject,
    resetProjects,
    toastMessage,
    dismissToast
  } = useProjects();

  const [selectedProject, setSelectedProject] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedTech('All');
    setSelectedStatus('All');
  };

  const isFiltered = searchQuery !== '' || selectedTech !== 'All' || selectedStatus !== 'All';

  return (
    <div className="app-root">
      {/* Toast Notification */}
      {toastMessage && (
        <div className={`toast-notification toast-${toastMessage.type} animate-slide-up`}>
          <div className="toast-content">
            <IconCheck size={18} className="toast-icon" />
            <span>{toastMessage.text}</span>
          </div>
          <button
            type="button"
            className="toast-close-btn"
            onClick={dismissToast}
            aria-label="Dismiss toast"
          >
            <IconClose size={16} />
          </button>
        </div>
      )}

      {/* Navbar */}
      <Navbar onOpenAddModal={() => setIsAddModalOpen(true)} />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero onOpenAddModal={() => setIsAddModalOpen(true)} />

        {/* Real-time Stats */}
        <Stats stats={stats} />

        {/* Projects Section */}
        <section id="projects" className="projects-section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Portfolio Showcase</span>
              <h2 className="section-title">
                Featured <span className="gradient-text">Developer Projects</span>
              </h2>
              <p className="section-subtitle">
                Explore real projects with live demos, GitHub repositories, technology stacks,
                and progress tracking.
              </p>
            </div>

            {/* Search & Dynamic Filter Controls */}
            <ProjectFilters
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedTech={selectedTech}
              setSelectedTech={setSelectedTech}
              selectedStatus={selectedStatus}
              setSelectedStatus={setSelectedStatus}
              totalResults={filteredProjects.length}
              totalProjects={projects.length}
              onResetFilters={handleResetFilters}
            />

            {/* Projects Grid / Empty State */}
            <ProjectList
              projects={filteredProjects}
              onSelectProject={(project) => setSelectedProject(project)}
              onDeleteProject={deleteProject}
              onOpenAddModal={() => setIsAddModalOpen(true)}
              onResetProjects={resetProjects}
              isFiltered={isFiltered}
              onResetFilters={handleResetFilters}
            />
          </div>
        </section>

        {/* Git & GitHub Learning Guide Section */}
        <GitWorkflow />

        {/* About DevTrack Section */}
        <About />

        {/* Contact Section */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Project Details Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {/* Add Project Modal */}
      <AddProjectModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddProject={addProject}
      />
    </div>
  );
}
