import React from 'react';
import { IconLayers, IconGitHub, IconGit } from './Icons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-container">
      <div className="container">
        <div className="footer-top">
          {/* Brand Info */}
          <div className="footer-brand-col">
            <a href="#home" className="footer-brand">
              <div className="brand-icon-wrapper-sm">
                <IconLayers size={18} />
              </div>
              <span className="brand-title">Dev<span className="gradient-text">Track</span></span>
            </a>
            <p className="footer-tagline">
              Track. Build. Ship. — The developer portfolio and project tracking platform built for modern Git workflows.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-links-col">
            <h4 className="footer-heading">Navigation</h4>
            <ul className="footer-nav">
              <li><a href="#home">Home</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#stats">Statistics</a></li>
              <li><a href="#git-workflow">Git Workflow</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Social / Connect */}
          <div className="footer-links-col">
            <h4 className="footer-heading">Connect & Code</h4>
            <ul className="footer-nav">
              <li>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-link-flex">
                  <IconGitHub size={16} />
                  <span>GitHub Profile</span>
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="mailto:developer@devtrack.example">
                  Email Developer
                </a>
              </li>
              <li>
                <a href="#git-workflow" className="footer-link-flex">
                  <IconGit size={16} />
                  <span>Git Cheat Sheet</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="copyright-text">
            © {currentYear} <strong>DevTrack</strong>. Crafted for developers & Git/GitHub training sessions.
          </p>
          <div className="footer-badge-clean">
            <span>Built with React + Vite</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
