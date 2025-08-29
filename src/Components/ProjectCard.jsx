// src/Components/ProjectCard.jsx
import React from "react";
import "../App.css";
import './ProjectCard.css';


const ProjectCard = ({ title, description, image, link, tags }) => {
  return (
    <div className="project-card">
      <img src={image} alt={title} className="project-image" />

      <div className="project-content">
        <h3 className="project-title">{title}</h3>
        <p className="project-description">{description}</p>

        <div className="project-tags">
          {tags.map((tag, index) => (
            <span className="project-tag" key={index}>
              {tag}
            </span>
          ))}
        </div>

        <a href={link} target="_blank" rel="noopener noreferrer" className="project-link">
          View Project
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;
