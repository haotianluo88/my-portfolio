interface ExperienceItem {
  company: string;
  role: string;
  description?: string;
}

const experiences: ExperienceItem[] = [
  {
    company: "Curtin HIVE",
    role: "Immersive Media Intern",
    description: "Developed VR and immersive media applications using Unity and C#.",
  },
  {
    company: "DAISO",
    role: "Retail Assistant",
  },
  {
    company: "Zambrero",
    role: "Supervisor",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="main-section">
      <h2 className="main-section-title">Experience</h2>

      <div className="space-y-3">
        {experiences.map((exp, index) => (
          <div key={index} className="card">
            <div className="card-title">{exp.role}</div>
            <div className="card-subtitle">{exp.company}</div>
            {exp.description && (
              <p className="card-description">{exp.description}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
