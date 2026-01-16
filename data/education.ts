export interface Education {
  degree: string;
  institution: string;
  location: string;
  graduationDate: string;
  details?: string[];
}

export const education: Education[] = [
  {
    degree: "Honours Bachelor of Science, specialized in Computer Science & Minor in Digital Humanities",
    institution: "University of Ottawa",
    location: "Ottawa, Canada",
    graduationDate: "May 2025",
  },
];
