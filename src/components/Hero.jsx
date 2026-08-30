import React from 'react';
import { IconRocket, IconPlus, IconTerminal, IconGit, IconCode, IconCheck } from './Icons';

export default function Hero({ onOpenAddModal }) {
  return (
    <section id="home" className="hero-section">
      <div className="hero-background-glow"></div>
      <div className="container hero-container">
        {/* Left Column: Hero Copy & CTA */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-pulse"></span>
            <span className="badge-text">Developer Portfolio & Project Tracker</span>
          </div>

          <h1 className="hero-title">
            Track. Build. <span className="gradient-text">Ship.</span>
          </h1>

          <p className="hero-subtitle">
            A simple project tracker for developers who love building things.
            Designed for real-world projects, live portfolio tracking, and interactive Git workflows.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary btn-lg btn-with-icon" id="hero-view-projects-btn">
              <IconRocket size={18} />
              <span>View Projects</span>
            </a>
            <button
              type="button"
              className="btn btn-secondary btn-lg btn-with-icon"
              onClick={onOpenAddModal}
              id="hero-add-project-btn"
            >
              <IconPlus size={18} />
              <span>Add Project</span>
            </button>
          </div>

          {/* Quick Features Highlight */}
          <div className="hero-highlights">
            <div className="highlight-item">
              <IconCheck size={16} className="highlight-icon" />
              <span>Instant LocalStorage</span>
            </div>
            <div className="highlight-item">
              <IconCheck size={16} className="highlight-icon" />
              <span>Git & GitHub Ready</span>
            </div>
            <div className="highlight-item">
              <IconCheck size={16} className="highlight-icon" />
              <span>Zero Backend Friction</span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive CSS/SVG Developer Illustration */}
        <div className="hero-visual">
          <div className="code-terminal-card">
            {/* Terminal Top Bar */}
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <div className="terminal-title">
                <IconTerminal size={14} className="terminal-title-icon" />
                <span>devtrack-cli ~ zsh</span>
              </div>
              <div className="terminal-status-badge">ONLINE</div>
            </div>

            {/* Terminal Body */}
            <div className="terminal-body">
              <div className="terminal-line">
                <span className="t-prompt">$</span>
                <span className="t-cmd">git status</span>
              </div>
              <div className="terminal-output t-dim">
                On branch <span className="t-cyan">main</span> — working tree clean
              </div>

              <div className="terminal-line">
                <span className="t-prompt">$</span>
                <span className="t-cmd">npm run dev</span>
              </div>
              <div className="terminal-output t-green">
                ✔ DevTrack v1.0 ready at <span className="t-underline">http://localhost:5173/</span>
              </div>

              <div className="terminal-line">
                <span className="t-prompt">$</span>
                <span className="t-cmd">git push origin main</span>
              </div>
              <div className="terminal-output t-accent">
                🚀 Deployed successfully to GitHub Pages!
              </div>

              {/* Interactive Floating Pill Inside Terminal */}
              <div className="terminal-card-floating">
                <div className="floating-metric">
                  <span className="metric-label">Status</span>
                  <span className="metric-value status-completed">Ready to Deploy</span>
                </div>
                <div className="floating-metric">
                  <span className="metric-label">Stack</span>
                  <span className="metric-value">React + Vite</span>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Technology Badges */}
          <div className="floating-badge badge-top-right animate-float">
            <IconGit size={16} className="badge-icon-git" />
            <span>git commit -m "feat"</span>
          </div>
          <div className="floating-badge badge-bottom-left animate-float-delayed">
            <IconCode size={16} className="badge-icon-react" />
            <span>React Hooks & LocalStorage</span>
          </div>
        </div>
      </div>
    </section>
  );
}
