import React from 'react';
import ProjectCard from 'Components/ProjectCard';
import '../../App.css';
import './Dashboard.css'; // adjust path if needed

function Dashboard() {
  const myProjects = [
    {
      title: 'React Portfolio',
      description: 'A personal portfolio built with React.',
      image: 'https://via.placeholder.com/300x150',
      link: 'https://example.com',
      tags: ['React', 'Firebase'],
    },
    {
      title: 'API Monitor',
      description: 'An app for monitoring APIs.',
      image: 'https://via.placeholder.com/300x150',
      link: 'https://example.com',
      tags: ['Node', 'Express'],
    },
    {
      title: 'Weather App',
      description: 'A weather forecasting app using OpenWeather API.',
      image: '/images/weather.png',
      link: 'https://github.com/you/weather-app',
      tags: ['React', 'API', 'Bootstrap'],
    },
    {
      title: 'Portfolio Website',
      description: 'My personal portfolio built in React.',
      image: '/images/portfolio.png',
      link: 'https://your-portfolio.com',
      tags: ['React', 'Tailwind'],
    },
    {
      title: 'Growth App Website',
      description: 'A solutional growth app for business.',
      image: 'image/growth.png',
      link: 'https://growth-app.com',
      tags: ['Html', 'CSS'],
    },
    // Add more projects here
  ];

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="dashboard-sidebar">
        <h2>Welcome!</h2>
        <p>This is your dashboard.</p>
        <ul>
          <li>👤 Profile</li>
          <li>📁 My Projects</li>
          <li>⚙️ Settings</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="dashboard-main">
        <h2>My Projects</h2>
        <div className="project-grid">
          {myProjects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
