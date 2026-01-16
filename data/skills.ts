export interface SkillCategory {
  category: string;
  items: string[];
}

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    items: ["Python", "Java", "SQL (Postgres)", "HTML/CSS", "SAS", "TypeScript"],
  },
  {
    category: "Frameworks & Libraries",
    items: ["React", "Next.js", "Flask", "Bootstrap", "Tailwind CSS", "OpenCV", "PyTorch"],
  },
  {
    category: "Tools & Cloud Technologies",
    items: ["Kubernetes", "Docker", "Git", "SAS Viya"],
  },
];
