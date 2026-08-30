/**
 * Default sample projects for DevTrack portfolio & project tracker.
 * Used when initializing application state or when resetting localStorage.
 */
export const initialProjects = [
  {
    id: "proj-1",
    name: "Food Rescue AI",
    description: "An intelligent platform connecting local restaurants with food shelters to minimize food waste using predictive AI logistics.",
    fullDescription: "Food Rescue AI bridges the gap between surplus food providers and local non-profit charities. Built with FastAPI and React, it utilizes machine learning algorithms to forecast excess inventory times, plan optimal dispatch routes, and generate real-time push notifications for volunteers.",
    technologies: ["React", "Python", "FastAPI", "MongoDB"],
    status: "Completed",
    githubUrl: "https://github.com/example/food-rescue-ai",
    liveUrl: "https://foodrescue-ai-demo.example.com",
    createdAt: "2024-01-15"
  },
  {
    id: "proj-2",
    name: "DevTrack",
    description: "A fast, sleek developer portfolio and project tracking tool designed for interactive Git & GitHub workshops and showcase portfolios.",
    fullDescription: "DevTrack is a modern React + Vite project designed to showcase real-world frontend architecture, dynamic filtering, statistics computation, and localStorage persistence. It also includes an interactive Git workflow explorer for teaching and pair programming.",
    technologies: ["React", "Vite", "JavaScript", "CSS"],
    status: "Completed",
    githubUrl: "https://github.com/example/devtrack",
    liveUrl: "https://example.github.io/devtrack/",
    createdAt: "2024-02-10"
  },
  {
    id: "proj-3",
    name: "Tree Adoption Platform",
    description: "A community forestry web app empowering citizens to sponsor, plant, and monitor urban trees with geospatial tracking.",
    fullDescription: "Built with Node.js, SQL, and React, this sustainability platform enables users to sponsor trees in municipal zones. Features include GPS mapping, growth photo timelines, automated watering reminders, and environmental impact badges.",
    technologies: ["React", "Node.js", "SQL", "JavaScript"],
    status: "In Progress",
    githubUrl: "https://github.com/example/tree-adoption-platform",
    liveUrl: "https://tree-adoption.example.com",
    createdAt: "2024-03-05"
  },
  {
    id: "proj-4",
    name: "AI Image Generator",
    description: "A creative studio web application generating high-resolution concept art, UI assets, and avatars using diffusion models.",
    fullDescription: "A full-stack creative suite integrating custom fine-tuned diffusion models with a sleek glassmorphic canvas UI. Includes prompt enhancers, seed variation controls, aspect ratio formatters, and one-click cloud asset export.",
    technologies: ["Python", "FastAPI", "React", "JavaScript"],
    status: "In Progress",
    githubUrl: "https://github.com/example/ai-image-generator",
    liveUrl: "https://artgen-studio.example.com",
    createdAt: "2024-03-20"
  },
  {
    id: "proj-5",
    name: "Business Analytics Dashboard",
    description: "An enterprise intelligence dashboard tracking revenue, MRR cohorts, conversion funnels, and KPI forecasts.",
    fullDescription: "Developed for executives and operations managers, this dashboard blends Power BI interactive reports with custom SQL pipelines and real-time frontend charts. Provides drill-downs into customer churn, sales velocity, and quarterly projections.",
    technologies: ["Power BI", "SQL", "Python"],
    status: "Completed",
    githubUrl: "https://github.com/example/business-analytics-dashboard",
    liveUrl: "https://analytics-demo.example.com",
    createdAt: "2023-11-18"
  },
  {
    id: "proj-6",
    name: "Habit Tracker",
    description: "A minimalist daily habit tracker and productivity dashboard featuring streak counters, heatmaps, and weekly insights.",
    fullDescription: "A lightweight, privacy-centric habit tracking application with gamified streak mechanics, customizable reminder schedules, monthly heatmaps, and offline-first storage support.",
    technologies: ["React", "JavaScript", "MongoDB", "Node.js"],
    status: "Planned",
    githubUrl: "https://github.com/example/habit-tracker",
    liveUrl: "https://habittracker-preview.example.com",
    createdAt: "2024-04-01"
  }
];

export const AVAILABLE_TECHNOLOGIES = [
  "All",
  "React",
  "Vite",
  "JavaScript",
  "Python",
  "FastAPI",
  "SQL",
  "MongoDB",
  "Power BI",
  "Node.js"
];

export const STATUS_OPTIONS = ["Completed", "In Progress", "Planned"];
