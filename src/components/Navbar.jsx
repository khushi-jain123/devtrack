import React, { useState, useEffect } from 'react';
import { IconLayers, IconMenu, IconClose, IconPlus, IconGit } from './Icons';

export default function Navbar({ onOpenAddModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Projects', href: '#projects' },
    { label: 'Stats', href: '#stats' },
    { label: 'Git Workflow', href: '#git-workflow' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Brand / Logo */}
        <a href="#home" className="navbar-brand">
          <div className="brand-icon-wrapper">
            <IconLayers size={22} className="brand-icon" />
          </div>
          <div className="brand-text">
            <span className="brand-title">Dev<span className="gradient-text">Track</span></span>
            <span className="brand-badge">v1.0</span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="desktop-nav">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="nav-link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="navbar-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm btn-with-icon"
            onClick={onOpenAddModal}
            id="nav-add-project-btn"
          >
            <IconPlus size={16} />
            <span>Add Project</span>
          </button>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
            id="mobile-menu-toggle-btn"
          >
            {isMobileMenuOpen ? <IconClose size={24} /> : <IconMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="mobile-drawer animate-slide-down">
          <nav className="mobile-nav-links">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="mobile-nav-link"
                onClick={handleLinkClick}
              >
                {link.label}
              </a>
            ))}
            <div className="mobile-nav-divider"></div>
            <button
              type="button"
              className="btn btn-primary w-full btn-with-icon"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenAddModal();
              }}
            >
              <IconPlus size={18} />
              <span>Add New Project</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
