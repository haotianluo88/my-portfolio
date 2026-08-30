interface SkillGroup {
  category: string;
  skills: string[];
}

const skillGroups: SkillGroup[] = [
  {
    category: "Programming Languages",
    skills: ["Java", "Python", "JavaScript", "TypeScript", "C#", "C++"],
  },
  {
    category: "Web Development",
    skills: ["React", "REST APIs"],
  },
  {
    category: "Backend & Database",
    skills: ["Spring Boot", "MySQL"],
  },
  {
    category: "Tools & Technologies",
    skills: ["Unity", "Docker", "Git"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="main-section">
      <h2 className="main-section-title">Technical Skills</h2>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <div key={index} className="skill-category">
            <h3>{group.category}</h3>
            <ul className="skill-list">
              {group.skills.map((skill) => (
                <li key={skill} className="skill-badge">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
