import { useState, useEffect, useMemo } from 'react';
import {
  getStoredProjects,
  addStoredProject,
  deleteStoredProject,
  resetStoredProjects
} from '../utils/storage';

export function useProjects() {
  const [projects, setProjects] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTech, setSelectedTech] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [toastMessage, setToastMessage] = useState(null);

  // Load projects from storage on mount
  useEffect(() => {
    const loaded = getStoredProjects();
    setProjects(loaded);
  }, []);

  // Show a timed toast notification helper
  const showToast = (message, type = 'success') => {
    setToastMessage({ text: message, type, id: Date.now() });
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Add project handler
  const handleAddProject = (projectData) => {
    const newProject = {
      id: `proj-${Date.now()}`,
      name: projectData.name.trim(),
      description: projectData.description.trim(),
      fullDescription: (projectData.fullDescription || projectData.description).trim(),
      technologies: Array.isArray(projectData.technologies)
        ? projectData.technologies
        : projectData.technologies
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean),
      status: projectData.status || 'In Progress',
      githubUrl: projectData.githubUrl ? projectData.githubUrl.trim() : '#',
      liveUrl: projectData.liveUrl ? projectData.liveUrl.trim() : '#',
      createdAt: new Date().toISOString().split('T')[0]
    };

    const updated = addStoredProject(newProject);
    setProjects(updated);
    showToast(`Project "${newProject.name}" was successfully added!`);
    return true;
  };

  // Delete project handler
  const handleDeleteProject = (projectId) => {
    const target = projects.find((p) => p.id === projectId);
    const updated = deleteStoredProject(projectId);
    setProjects(updated);
    showToast(
      target ? `Deleted "${target.name}"` : 'Project deleted.',
      'info'
    );
  };

  // Reset to default sample projects
  const handleResetProjects = () => {
    const reset = resetStoredProjects();
    setProjects(reset);
    setSearchQuery('');
    setSelectedTech('All');
    setSelectedStatus('All');
    showToast('Reset to original sample projects!', 'info');
  };

  // Filtered projects computation
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      // Search match in name, description, fullDescription, or technologies
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        project.name.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        (project.fullDescription && project.fullDescription.toLowerCase().includes(query)) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(query));

      // Technology match
      const matchesTech =
        selectedTech === 'All' ||
        project.technologies.some(
          (tech) => tech.toLowerCase() === selectedTech.toLowerCase()
        );

      // Status match
      const matchesStatus =
        selectedStatus === 'All' ||
        project.status.toLowerCase() === selectedStatus.toLowerCase();

      return matchesSearch && matchesTech && matchesStatus;
    });
  }, [projects, searchQuery, selectedTech, selectedStatus]);

  // Dynamic statistics computation
  const stats = useMemo(() => {
    const totalProjects = projects.length;
    
    // Set of all unique technologies across all projects
    const allTechs = new Set();
    projects.forEach((p) => {
      if (Array.isArray(p.technologies)) {
        p.technologies.forEach((tech) => allTechs.add(tech.trim()));
      }
    });

    const completedProjects = projects.filter(
      (p) => p.status?.toLowerCase() === 'completed'
    ).length;

    const inProgressProjects = projects.filter(
      (p) => p.status?.toLowerCase() === 'in progress'
    ).length;

    const plannedProjects = projects.filter(
      (p) => p.status?.toLowerCase() === 'planned'
    ).length;

    return {
      totalProjects,
      technologiesCount: allTechs.size,
      completedProjects,
      inProgressProjects,
      plannedProjects
    };
  }, [projects]);

  return {
    projects,
    filteredProjects,
    searchQuery,
    setSearchQuery,
    selectedTech,
    setSelectedTech,
    selectedStatus,
    setSelectedStatus,
    stats,
    addProject: handleAddProject,
    deleteProject: handleDeleteProject,
    resetProjects: handleResetProjects,
    toastMessage,
    dismissToast: () => setToastMessage(null)
  };
}
