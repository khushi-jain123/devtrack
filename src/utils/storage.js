import { initialProjects } from '../data/projects';

const STORAGE_KEY = 'devtrack_projects_data_v1';

/**
 * Safely retrieve projects from localStorage.
 * If none exist or parsing fails, returns initial default sample projects.
 */
export function getStoredProjects() {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);
    if (!rawData) {
      // First time loading - initialize with sample projects
      saveStoredProjects(initialProjects);
      return initialProjects;
    }
    const parsed = JSON.parse(rawData);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return initialProjects;
  } catch (error) {
    console.error('Error reading projects from localStorage:', error);
    return initialProjects;
  }
}

/**
 * Save projects array to localStorage.
 */
export function saveStoredProjects(projects) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch (error) {
    console.error('Error saving projects to localStorage:', error);
  }
}

/**
 * Add a new project to localStorage.
 */
export function addStoredProject(newProject) {
  const current = getStoredProjects();
  const updated = [newProject, ...current];
  saveStoredProjects(updated);
  return updated;
}

/**
 * Delete a project by ID from localStorage.
 */
export function deleteStoredProject(projectId) {
  const current = getStoredProjects();
  const updated = current.filter((p) => p.id !== projectId);
  saveStoredProjects(updated);
  return updated;
}

/**
 * Reset localStorage to initial sample projects.
 */
export function resetStoredProjects() {
  saveStoredProjects(initialProjects);
  return initialProjects;
}
