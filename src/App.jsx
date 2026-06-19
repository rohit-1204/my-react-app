import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import './App.css'


function App() {
  return (
    <div className="container">

      <section className="hero">
        <h1>Rohit Pathare</h1>
        <h2>DevOps Engineer & Frontend Developer</h2>
        <p>
          AWS • Jenkins • Docker • Linux • Nginx • React • CI/CD
        </p>

        <a href="#projects" className="btn">
          View Projects
        </a>
      </section>

      <section className="stats">
        <div className="stat-card">
          <h3>4+</h3>
          <p>Years Experience</p>
        </div>

        <div className="stat-card">
          <h3>10+</h3>
          <p>Projects Delivered</p>
        </div>

        <div className="stat-card">
          <h3>5+</h3>
          <p>DevOps Tools</p>
        </div>
      </section>

      <section className="skills">
        <h2>Technical Skills</h2>

        <div className="skill-list">
          <span>AWS EC2</span>
          <span>Jenkins</span>
          <span>Docker</span>
          <span>Linux</span>
          <span>Nginx</span>
          <span>GitHub</span>
          <span>React</span>
          <span>Angular</span>
          <span>TypeScript</span>
        </div>
      </section>

      <section className="projects" id="projects">
        <h2>Featured Projects</h2>

        <div className="project-grid">

          <div className="project-card">
            <h3>React CI/CD Pipeline</h3>
            <p>
              Automated deployment using GitHub, Jenkins,
              Nginx and AWS EC2.
            </p>
          </div>

          <div className="project-card">
            <h3>Portfolio Deployment</h3>
            <p>
              Built and deployed React application with
              automatic builds and deployments.
            </p>
          </div>

          <div className="project-card">
            <h3>Frontend Applications</h3>
            <p>
              Developed enterprise applications using
              React, Angular and TypeScript.
            </p>
          </div>

        </div>
      </section>

      <footer>
        🚀 Hosted on AWS EC2 | Deployed via Jenkins & Nginx
      </footer>

    </div>
  );
}

export default App;