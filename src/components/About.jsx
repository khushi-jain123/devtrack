import React from 'react';
import { IconCode, IconBarChart, IconCpu, IconGit } from './Icons';

export default function About() {
  const pillars = [
    {
      title: 'Full-Stack Development',
      icon: <IconCode size={26} className="pillar-icon text-cyan" />,
      description:
        'Architecting fast, accessible, and responsive user interfaces with modern React, Vite, CSS, and clean component-driven patterns.',
      skills: ['React', 'JavaScript', 'Vite', 'HTML5/CSS3', 'REST APIs', 'Node.js']
    },
    {
      title: 'Data & Business Analytics',
      icon: <IconBarChart size={26} className="pillar-icon text-purple" />,
      description:
        'Transforming raw event data and operational metrics into actionable executive dashboards, funnel insights, and predictive models.',
      skills: ['SQL Pipelines', 'Power BI', 'Data Modeling', 'KPI Dashboards', 'Python']
    },
    {
      title: 'AI & Intelligent Automation',
      icon: <IconCpu size={26} className="pillar-icon text-green" />,
      description:
        'Harnessing modern Large Language Models and computer vision to automate workflows, summarize context, and build generative tooling.',
      skills: ['FastAPI', 'LLM Integration', 'Automation', 'Python', 'Diffusion Models']
    },
    {
      title: 'Git & Version Control',
      icon: <IconGit size={26} className="pillar-icon text-amber" />,
      description:
        'Mastering professional Git workflows, collaborative pull requests, atomic commits, branch strategies, and automated CI/CD deployments.',
      skills: ['Git CLI', 'GitHub Pages', 'Branching & Merging', 'Pull Requests', 'CI/CD']
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-eyebrow">About DevTrack</span>
          <h2 className="section-title">
            Built for Modern <span className="gradient-text">Developers</span>
          </h2>
          <p className="section-subtitle">
            DevTrack is a lightweight, high-performance portfolio and project tracker built to
            showcase your projects, monitor build milestones, and master modern Git & GitHub workflows.
          </p>
        </div>

        {/* 4 Feature/Skill Cards */}
        <div className="pillars-grid">
          {pillars.map((pillar, idx) => (
            <div key={idx} className="pillar-card">
              <div className="pillar-header">
                <div className="pillar-icon-box">{pillar.icon}</div>
                <h3 className="pillar-title">{pillar.title}</h3>
              </div>
              <p className="pillar-description">{pillar.description}</p>
              <div className="pillar-tags">
                {pillar.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="pillar-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Philosophy Callout Banner */}
        <div className="about-banner">
          <div className="about-banner-text">
            <h4 className="banner-heading">Why DevTrack for Git & GitHub Teaching?</h4>
            <p className="banner-desc">
              Traditional tutorial apps often feel disconnected from production workflows.
              DevTrack provides real state management, modular components, persistent local storage,
              responsive styling, and clear commit milestones so learners experience the full software lifecycle.
            </p>
          </div>
          <div className="about-banner-badge">
            <span>100% Client-Side</span>
            <span>Zero Config</span>
          </div>
        </div>
      </div>
    </section>
  );
}
