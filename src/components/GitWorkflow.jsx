import React, { useState } from 'react';
import { IconGit, IconTerminal, IconCheck, IconCopy, IconGitHub, IconRocket } from './Icons';

export default function GitWorkflow() {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const workflowSteps = [
    {
      step: '01',
      title: 'Create Project',
      command: 'npm create vite@latest devtrack -- --template react',
      desc: 'Initialize the local React + Vite codebase on your machine.'
    },
    {
      step: '02',
      title: 'git init',
      command: 'git init',
      desc: 'Transform the local folder into an active Git version-controlled repository.'
    },
    {
      step: '03',
      title: 'git add',
      command: 'git add .',
      desc: 'Stage all modified files and new assets to the staging index.'
    },
    {
      step: '04',
      title: 'git commit',
      command: 'git commit -m "feat: initial DevTrack portfolio setup"',
      desc: 'Record a snapshot of the staged changes permanently in history.'
    },
    {
      step: '05',
      title: 'git push',
      command: 'git push -u origin main',
      desc: 'Upload local commits to the remote repository on GitHub.'
    },
    {
      step: '06',
      title: 'GitHub Repo',
      command: 'git remote add origin https://github.com/<user>/devtrack.git',
      desc: 'Host your repository in the cloud for collaboration and tracking.'
    },
    {
      step: '07',
      title: 'GitHub Pages',
      command: 'npm run deploy',
      desc: 'Trigger the gh-pages automated build and deployment pipeline.'
    },
    {
      step: '08',
      title: 'Live Website',
      command: 'https://<username>.github.io/devtrack/',
      desc: 'Your application is globally accessible and production live!'
    }
  ];

  const commonCommands = [
    {
      cmd: 'git init',
      explanation: 'Initialize a brand-new Git repository in the current folder.'
    },
    {
      cmd: 'git status',
      explanation: 'Check the status of working directory files and staging area.'
    },
    {
      cmd: 'git add .',
      explanation: 'Stage all modified, newly created, and deleted files for commit.'
    },
    {
      cmd: 'git commit -m "Your descriptive message"',
      explanation: 'Commit staged changes with a concise summary message.'
    },
    {
      cmd: 'git branch',
      explanation: 'List all existing local branches (* marks the active branch).'
    },
    {
      cmd: 'git checkout -b feature/project-modal',
      explanation: 'Create and switch to a new branch for isolated feature development.'
    },
    {
      cmd: 'git push -u origin main',
      explanation: 'Push local commits to GitHub and set the upstream tracking branch.'
    },
    {
      cmd: 'git pull origin main',
      explanation: 'Fetch and merge the latest remote commits into your local branch.'
    },
    {
      cmd: 'git merge feature/project-modal',
      explanation: 'Merge changes from the specified feature branch into the active branch.'
    }
  ];

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  return (
    <section id="git-workflow" className="git-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-eyebrow">Interactive Teaching Guide</span>
          <h2 className="section-title">
            Git & GitHub <span className="gradient-text">Lifecycle & Workflow</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive visual roadmap from local code creation to GitHub pull requests
            and global deployment on GitHub Pages.
          </p>
        </div>

        {/* Visual Pipeline Roadmap */}
        <div className="pipeline-wrapper">
          <div className="pipeline-header-bar">
            <IconGit size={20} className="text-amber" />
            <span>End-to-End Deployment Pipeline</span>
          </div>

          <div className="pipeline-steps-grid">
            {workflowSteps.map((item, idx) => (
              <div key={idx} className="pipeline-card">
                <div className="pipeline-card-top">
                  <span className="pipeline-step-badge">STEP {item.step}</span>
                  {idx < workflowSteps.length - 1 && (
                    <span className="pipeline-connector-indicator">↓</span>
                  )}
                </div>
                <h4 className="pipeline-step-title">{item.title}</h4>
                <p className="pipeline-step-desc">{item.desc}</p>
                <div className="pipeline-code-box">
                  <code>{item.command}</code>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Common Git Commands Grid */}
        <div className="git-commands-section">
          <div className="commands-header">
            <div className="commands-title-group">
              <IconTerminal size={22} className="text-cyan" />
              <h3 className="commands-title">Essential Git Commands Cheatsheet</h3>
            </div>
            <span className="commands-subtitle">Click copy button to quickly grab any command during the demo</span>
          </div>

          <div className="commands-grid">
            {commonCommands.map((item, idx) => (
              <div key={idx} className="command-card">
                <div className="command-code-row">
                  <code className="command-text">{item.cmd}</code>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => handleCopy(item.cmd, idx)}
                    title="Copy command to clipboard"
                    aria-label={`Copy ${item.cmd}`}
                  >
                    {copiedIndex === idx ? (
                      <>
                        <IconCheck size={14} className="text-green" />
                        <span className="text-xs text-green">Copied!</span>
                      </>
                    ) : (
                      <>
                        <IconCopy size={14} />
                        <span className="text-xs">Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="command-desc">{item.explanation}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Branching & Pull Request Demo Tip */}
        <div className="git-pro-tip-card">
          <div className="tip-badge">
            <IconRocket size={16} />
            <span>Demonstration Strategy</span>
          </div>
          <h4 className="tip-title">Teaching Branching & Pull Requests in DevTrack</h4>
          <div className="tip-grid">
            <div className="tip-col">
              <strong className="tip-heading">1. Create Feature Branch:</strong>
              <p className="tip-text">
                Demonstrate branching by creating <code>feature/add-project-filter</code> to add a new filter pill or UI enhancement without modifying the main branch.
              </p>
            </div>
            <div className="tip-col">
              <strong className="tip-heading">2. Open Pull Request:</strong>
              <p className="tip-text">
                Push the feature branch to GitHub, open a PR against <code>main</code>, review the clean diffs, and demonstrate the Merge pull request button.
              </p>
            </div>
            <div className="tip-col">
              <strong className="tip-heading">3. One-Click Ship:</strong>
              <p className="tip-text">
                Pull updated <code>main</code> and run <code>npm run deploy</code> to see GitHub Pages automatically serve the fresh live build.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
