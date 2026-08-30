interface Project {
  title: string;
  description: string;
  technologies: string[];
  githubLink?: string;
  liveLink?: string;
}

const projects: Project[] = [
  {
    title: "Tracking Trips",
    description: "A full-stack web application for tracking travel trips, built with React and Spring Boot.",
    technologies: ["React", "TypeScript", "Spring Boot", "REST APIs"],
  },
  {
    title: "Immersive Nature",
    description:
      "A VR application developed during my Curtin HIVE internship, creating immersive interactive nature experiences.",
    technologies: ["Unity", "C#", "VR/AR"],
    githubLink: "#", // Replace with actual GitHub link when available
  },
  {
    title: "HCI Fall Detection",
    description: "Human-Computer Interaction application focused on fall detection technology.",
    technologies: ["HCI", "Sensors", "Data Processing"],
  },
  {
    title: "Computer Vision Capstone",
    description: "Capstone project exploring computer vision techniques and applications.",
    technologies: ["Python", "Computer Vision", "OpenCV"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="main-section">
      <h2 className="main-section-title">Projects</h2>

      <div className="project-grid">
        {projects.map((project, index) => (
          <article key={index} className="project-card">
            <div className="project-header">
              <h3 className="project-title">{project.title}</h3>
            </div>

            <p className="project-description">{project.description}</p>

            <div className="project-tags">
              {project.technologies.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
