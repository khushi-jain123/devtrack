# DevTrack

> **Track. Build. Ship.**

A modern, lightweight Developer Portfolio & Project Tracker built with **React** and **Vite**. DevTrack is specifically designed for real-world project tracking, portfolio showcases, and hands-on **Git & GitHub training sessions**.

---

## 🌟 Overview

DevTrack provides an end-to-end client-side project management and developer showcase experience. It includes dynamic search, technology stack and status filtering, project modals, form validation, localStorage persistence, real-time statistics calculation, an interactive Git workflow visualizer, and zero-config deployment to GitHub Pages.

---

## ✨ Features

- **Dynamic Search & Filtering:** Filter projects by name, description, tags, and status (*Completed*, *In Progress*, *Planned*) in real time without reloading.
- **Interactive Project Details Modal:** Inspect architectural summaries, tool stacks, live links, and GitHub repositories.
- **Add & Delete Projects with Persistence:** Full client-side CRUD with `localStorage` fallback and safe data restoration.
- **Dynamic Metrics & Statistics:** Calculates total projects, unique technologies, completed builds, and active items on the fly.
- **Git & GitHub Workflow Explorer:** Visual step-by-step pipeline (`git init` → `git add` → `git commit` → `git push` → `GitHub Pages`) and interactive one-click copy command cheatsheet.
- **Client-Side Contact Form:** Instant validation with success feedback.
- **Responsive & Modern Design:** Mobile-first layout, dark developer dashboard theme, glassmorphism, glowing accents, and CSS micro-animations without external UI frameworks.
- **Zero Backend Required:** 100% browser-powered with React Hooks and localStorage.

---

## 🛠️ Tech Stack

- **Core:** [React 18](https://react.dev/)
- **Bundler & Dev Server:** [Vite 5](https://vitejs.dev/)
- **Language:** JavaScript (ES Modules)
- **Styling:** Modern Vanilla CSS (CSS Grid, Flexbox, Custom Properties, Glassmorphism)
- **State Management:** React Hooks (`useState`, `useEffect`, `useMemo`, Custom Hooks)
- **Persistence:** Browser `localStorage`
- **Deployment:** [gh-pages](https://www.npmjs.com/package/gh-pages) / GitHub Actions

---

## 📁 Project Structure

```text
devtrack/
├── index.html               # Entry HTML with meta tags & typography
├── package.json             # Scripts & dependencies
├── vite.config.js           # Vite configuration with GitHub Pages base path
├── src/
│   ├── main.jsx             # React DOM entry point
│   ├── App.jsx              # Main App layout & modal orchestration
│   ├── index.css            # Modern dark design system & responsive styling
│   ├── components/
│   │   ├── Icons.jsx        # Lightweight SVG icon collection
│   │   ├── Navbar.jsx       # Responsive header with mobile menu
│   │   ├── Hero.jsx         # Hero section with interactive terminal graphic
│   │   ├── Stats.jsx        # Dynamic statistics cards
│   │   ├── ProjectFilters.jsx # Search input, status & tech chips
│   │   ├── ProjectCard.jsx  # Card with status pill, tags & delete confirmation
│   │   ├── ProjectList.jsx  # Grid wrapper and empty state UI
│   │   ├── ProjectModal.jsx # Full project details modal view
│   │   ├── AddProjectModal.jsx # Validated project creation modal
│   │   ├── GitWorkflow.jsx  # Visual Git pipeline & command cheatsheet
│   │   ├── About.jsx        # Developer pillars & portfolio background
│   │   ├── Contact.jsx      # Client-side contact form with validation
│   │   └── Footer.jsx       # Footer with branding & social links
│   ├── data/
│   │   └── projects.js      # Sample project dataset & tech taxonomies
│   ├── hooks/
│   │   └── useProjects.js   # Custom hook for filtering, metrics & persistence
│   └── utils/
│       └── storage.js       # Safe localStorage wrapper (CRUD + reset)
└── README.md
```

---

## 🚀 Getting Started Locally

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for Production
```bash
npm run build
```

---

## 🌐 GitHub Repository & GitHub Pages Setup

### Step 1: Initialize Git & Commit
```bash
# Initialize local git repository
git init

# Stage all files
git add .

# Create initial commit
git commit -m "feat: initial DevTrack project setup"
```

### Step 2: Create Remote Repository on GitHub
1. Go to [GitHub](https://github.com/new) and create a repository named **`devtrack`** (public).
2. Link your local repository:
```bash
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/devtrack.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy to GitHub Pages
DevTrack is pre-configured with `gh-pages` and Vite base path `/devtrack/`:
```bash
npm run deploy
```

Your live website will be published at:
```text
https://<YOUR_GITHUB_USERNAME>.github.io/devtrack/
```

> **Note:** Under GitHub Repository Settings ➔ **Pages**, verify that the source is set to deploy from the **`gh-pages`** branch.

---

## 🎓 Suggested Git & GitHub Teaching Session Plan

This project is structured so you can present practical Git & GitHub workflows stage-by-stage. Here is a recommended logical progression:

### 1. Step-by-Step Commit History for Demo

| Commit Message | Files / Areas Changed | Teaching Concept |
| :--- | :--- | :--- |
| `feat: initialize React + Vite project structure` | `package.json`, `vite.config.js`, `index.html` | Explaining `git init`, `.gitignore`, package dependencies |
| `feat: create responsive navbar and hero section` | `Navbar.jsx`, `Hero.jsx`, `index.css` | Atomic commits, writing meaningful commit messages |
| `feat: add sample projects and project card grid` | `projects.js`, `ProjectCard.jsx`, `ProjectList.jsx` | Inspecting `git status` and `git diff` before staging |
| `feat: add dynamic search and technology filters` | `ProjectFilters.jsx`, `useProjects.js` | Managing component state and computed metrics |
| `feat: implement project details modal` | `ProjectModal.jsx` | Creating a feature branch (`git checkout -b feature/details-modal`) |
| `feat: implement localStorage persistence and CRUD` | `storage.js`, `AddProjectModal.jsx` | Merging feature branches with `git merge` |
| `feat: add interactive Git workflow guide` | `GitWorkflow.jsx` | Explaining the Git lifecycle directly inside the app |
| `feat: add about and contact section` | `About.jsx`, `Contact.jsx`, `Footer.jsx` | Reviewing commit history with `git log --oneline` |
| `chore: configure GitHub Pages automated deployment` | `vite.config.js`, `package.json` | Remote remotes, `git push`, and CI/CD hosting |

---

### 2. Live Teaching Talking Points

1. **`git init` & Repository Setup:** Explain what `.git` folder does and why we ignore `node_modules` with `.gitignore`.
2. **Staging vs Committing:** Demonstrate `git add <file>` vs `git add .` and how commits act as saved checkpoints.
3. **Branching (`git checkout -b <branch>`):** Show students how to isolate experiments without breaking the `main` branch.
4. **Pull Requests (PRs):** Push a feature branch to GitHub, open a PR in the GitHub web interface, review the diff, and merge.
5. **Continuous Deployment (`gh-pages`):** Demonstrate how `npm run deploy` builds the dist folder and pushes to the `gh-pages` branch for instant global hosting.

---

## 📋 Available NPM Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts Vite local development server with Hot Module Replacement (HMR) |
| `npm run build` | Compiles optimized production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run predeploy` | Automatically triggers `npm run build` prior to deployment |
| `npm run deploy` | Deploys the `dist/` directory to GitHub Pages via `gh-pages` |

---

## 🔮 Future Improvements

- Dark / Light mode toggle switch.
- Export / Import project data as JSON.
- GitHub API integration to fetch live stars and commit counts dynamically.
- Custom tag color pickers.

---

## 📄 License
MIT License © DevTrack. Built for developer education and portfolio tracking.
