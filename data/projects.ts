export interface Project {
  title: string;
  description: string;
  technologies: string[];
  period: string;
  highlights: string[];
  link?: string;
  github?: string;
}

export const projects: Project[] = [
  {
    title: "Full-Stack NLP Music App",
    period: "Sept 2024 – Dec 2024",
    description: "A full-stack NLP music recommendation web platform using sentiment analysis, Spotify API, and audio feature classification to deliver emotion-based song suggestions to users.",
    technologies: ["Python", "Flask", "React", "NLP Modeling", "Hugging Face", "PyTorch", "Spotify API"],
    highlights: [
      "Developed sentiment analysis pipeline for emotion-based music recommendations",
      "Integrated Spotify API for music data and audio feature extraction",
      "Built responsive React frontend with intuitive user experience",
    ],
  },
  {
    title: "Video Person Identification",
    period: "Jan 2024 – Apr 2024",
    description: "A computer vision pipeline to identify individuals across video frames using histogram-based feature extraction and similarity scoring.",
    technologies: ["Python", "OpenCV", "Computer Vision", "Machine Learning"],
    highlights: [
      "Designed and implemented computer vision pipeline for person identification across video frames",
      "Built modular Python components leveraging OpenCV for ROI selection and GrabCut-based segmentation",
      "Applied supervised evaluation techniques to assess accuracy and refine feature engineering",
    ],
  },
];
