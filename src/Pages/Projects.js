import React from 'react';
import ProjectCard from 'Components/ProjectCard';

function Projects() {
  const projectList = [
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
        tags: ['Html', 'CSS']
    },
    // Add more projects here
  ];

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', padding: '20px' }}>
      {projectList.map((proj, index) => (
        <ProjectCard key={index} {...proj} />
      ))}
    </div>
  );
}

export default Projects;
