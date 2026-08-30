import React from 'react';
import { IconLayers, IconCpu, IconCheck, IconRocket } from './Icons';

export default function Stats({ stats }) {
  const statItems = [
    {
      id: 'total',
      label: 'Total Projects',
      value: stats.totalProjects,
      description: 'Tracked in portfolio',
      icon: <IconLayers size={24} className="stat-icon icon-cyan" />,
      colorClass: 'stat-glow-cyan',
      highlight: 'Live count'
    },
    {
      id: 'tech',
      label: 'Technologies Used',
      value: stats.technologiesCount,
      description: 'Languages & frameworks',
      icon: <IconCpu size={24} className="stat-icon icon-purple" />,
      colorClass: 'stat-glow-purple',
      highlight: 'Unique stacks'
    },
    {
      id: 'completed',
      label: 'Completed Projects',
      value: stats.completedProjects,
      description: 'Shipped & deployed',
      icon: <IconCheck size={24} className="stat-icon icon-green" />,
      colorClass: 'stat-glow-green',
      highlight: 'Production ready'
    },
    {
      id: 'building',
      label: 'Currently Building',
      value: stats.inProgressProjects,
      description: 'Active development',
      icon: <IconRocket size={24} className="stat-icon icon-amber" />,
      colorClass: 'stat-glow-amber',
      highlight: `${stats.plannedProjects} planned`
    }
  ];

  return (
    <section id="stats" className="stats-section">
      <div className="container">
        <div className="section-header-compact">
          <span className="section-eyebrow">Real-Time Metrics</span>
          <h2 className="section-title-sm">Portfolio Pulse & Overview</h2>
        </div>

        <div className="stats-grid">
          {statItems.map((item) => (
            <div key={item.id} className={`stat-card ${item.colorClass}`}>
              <div className="stat-card-top">
                <div className="stat-icon-wrapper">{item.icon}</div>
                <span className="stat-badge">{item.highlight}</span>
              </div>
              <div className="stat-number">{item.value}</div>
              <div className="stat-label">{item.label}</div>
              <div className="stat-desc">{item.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
