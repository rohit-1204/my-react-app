import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import './App.css'

function App() {
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>Rohit Patil</h1>
      <h2>DevOps Engineer | Frontend Developer</h2>

      <p>
        Welcome to my DevOps Portfolio
      </p>

      <hr />

      <h2>Skills</h2>
      <ul style={{ listStyle: 'none' }}>
        <li>AWS EC2</li>
        <li>Jenkins</li>
        <li>Docker</li>
        <li>Git & GitHub</li>
        <li>Linux</li>
        <li>Nginx</li>
        <li>React.js</li>
        <li>Angular</li>
      </ul>

      <hr />

      <h2>Projects</h2>

      <div>
        <h3>React CI/CD Pipeline</h3>
        <p>
          Built a CI/CD pipeline using GitHub, Jenkins, Nginx and AWS EC2.
        </p>
      </div>

      <div>
        <h3>React Portfolio Website</h3>
        <p>
          Developed and deployed a React application on AWS EC2.
        </p>
      </div>

      <hr />

      <h2>Contact</h2>

      <p>Email: rohit@example.com</p>
      <p>GitHub: github.com/rohit-1204</p>

      <hr />

      <h3>🚀 Deployed Using Jenkins + Nginx + AWS EC2</h3>
    </div>
  )
}

export default App