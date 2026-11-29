import { useEffect, useState } from "react";
import { skillsAPI } from "../services/api";
import { getSkillIcon } from "../utils/skillIcons";

const FALLBACK_SKILLS = [
  { name: "React", icon: "react" },
  { name: "JavaScript", icon: "javascript" },
  { name: "CSS", icon: "css" },
  { name: "HTML", icon: "html" },
  { name: "Bootstrap", icon: "bootstrap" },
  { name: "Git & GitHub", icon: "github" },
  { name: "Vscode", icon: "vscode" },
];

export default function Skills() {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const res = await skillsAPI.getAll();
        setSkills(res.data.length > 0 ? res.data : FALLBACK_SKILLS);
      } catch (err) {
        console.error("Failed to fetch skills:", err);
        setSkills(FALLBACK_SKILLS);
      }
    };

    fetchSkills();
  }, []);

  const visibleSkills = skills.length > 0 ? skills : FALLBACK_SKILLS;

  return (
    <section id="skills" className="skills-section">
      <div className="skill-maindiv">
        <h2>
          My <span>Skills</span>
        </h2>

        <p className="skills-text">
          Technologies and tools I use to build modern web applications.
        </p>

        <div className="skills-grid">
          {visibleSkills.map((skill, index) => {
            const Icon = getSkillIcon(skill.icon || skill.name);
            return (
              <div className="glass-card" key={skill._id || `${skill.name}-${index}`}>
                <div className="glass-icon">
                  <Icon />
                </div>
                <h3>{skill.name}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
