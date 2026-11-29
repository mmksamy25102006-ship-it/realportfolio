import { useEffect, useState } from "react";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaGithub,
  FaJs,
  FaNodeJs,
  FaServer,
  FaDatabase,
  FaPython,
  FaFigma,
  FaCode,
} from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { skillsAPI } from "../services/api";

const ICONS = {
  react: FaReact,
  javascript: FaJs,
  js: FaJs,
  css: FaCss3Alt,
  html: FaHtml5,
  bootstrap: FaBootstrap,
  github: FaGithub,
  "git & github": FaGithub,
  git: FaGithub,
  vscode: VscVscode,
  node: FaNodeJs,
  nodejs: FaNodeJs,
  express: FaServer,
  mongodb: FaDatabase,
  database: FaDatabase,
  python: FaPython,
  figma: FaFigma,
  code: FaCode,
};

const FALLBACK_SKILLS = [
  { name: "React", icon: "react" },
  { name: "JavaScript", icon: "javascript" },
  { name: "CSS", icon: "css" },
  { name: "HTML", icon: "html" },
  { name: "Bootstrap", icon: "bootstrap" },
  { name: "Git & GitHub", icon: "github" },
  { name: "Vscode", icon: "vscode" },
];

function getIcon(key, name) {
  const normalized = String(key || name || "code").toLowerCase().trim();
  return ICONS[normalized] || FaCode;
}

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
            const Icon = getIcon(skill.icon, skill.name);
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
