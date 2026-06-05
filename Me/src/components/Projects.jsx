import React from 'react'

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Project 1',
      description: 'Add your first project description here',
      vercelLink: 'https://vercel.com/your-project-1'
    },
    {
      id: 2,
      title: 'Project 2',
      description: 'Add your second project description here',
      vercelLink: 'https://vercel.com/your-project-2'
    },
    {
      id: 3,
      title: 'Project 3',
      description: 'Add your third project description here',
      vercelLink: 'https://vercel.com/your-project-3'
    }
  ]

  return (
    <section id="projects" className="section projects-section">
      <div className="section-content">
        <h2>My Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.vercelLink} target="_blank" rel="noopener noreferrer" className="project-link">
                View Live Demo →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
