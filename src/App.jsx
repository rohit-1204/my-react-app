import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import './App.css'

function App() {
  return (
    <div className="container">
      <header className="hero">
        <h1>Rohit Patil</h1>
        <h2>DevOps Engineer | Frontend Developer</h2>
        <p>
          Passionate about AWS, Jenkins, Docker, Linux, React and CI/CD
          automation.
        </p>
      </header>

      <section className="card">
        <h2>Skills</h2>
        <div className="skills">
          <span>AWS</span>
          <span>Jenkins</span>
          <span>Docker</span>
          <span>Linux</span>
          <span>Nginx</span>
          <span>Git</span>
          <span>GitHub</span>
          <span>React</span>
          <span>Angular</span>
        </div>
      </section>

      <section className="card">
        <h2>Projects</h2>

        <div className="project">
          <h3>React CI/CD Pipeline</h3>
          <p>
            Automated build and deployment using GitHub, Jenkins, Nginx and AWS EC2.
          </p>
        </div>

        <div className="project">
          <h3>Portfolio Website Deployment</h3>
          <p>
            Built and deployed a React application with automatic deployments.
          </p>
        </div>
      </section>

      <section className="card">
        <h2>Contact</h2>
        <p>Email: your-email@gmail.com</p>
        <p>GitHub: github.com/rohit-1204</p>
      </section>

      <footer>
        🚀 Deployed using Jenkins + Nginx + AWS EC2
      </footer>
    </div>
  )
}

export default App