export interface Experience {
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  description: string[];
  skills?: string[];
}

export const experiences: Experience[] = [
  {
    title: "Associate Technical Consultant",
    company: "SAS Institute",
    location: "Ottawa, Hybrid",
    startDate: "June 2025",
    endDate: "Present",
    type: "Full-time",
    description: [
      "Reduced manual configuration effort by automating SAS Viya tasks through Python Command-Line Tools",
      "Improved deployment reliability by validating Kubernetes-based Viya configurations prior to production",
      "Completed intensive hands-on training in analytics platforms, machine learning, cloud-native deployments and Kubernetes-based administration",
    ],
    skills: ["Python", "SAS Viya", "Kubernetes", "Cloud-Native Deployments", "Machine Learning"],
  },
  {
    title: "Information System Analyst",
    company: "Government of Canada - Vendor Management",
    location: "Ottawa, Hybrid",
    startDate: "Jan 2025",
    endDate: "Apr 2025",
    type: "Full-time",
    description: [
      "Enhanced performance of technical Service Level Agreements by updating and creating workflows with Power Query and VBA that reduced response and resolve times by 20%",
    ],
    skills: ["Power Query", "VBA", "Excel", "Process Automation"],
  },
  {
    title: "Web Developer",
    company: "Government of Canada - Vendor Management",
    location: "Ottawa, Hybrid",
    startDate: "Sept 2024",
    endDate: "Dec 2024",
    type: "Full-time",
    description: [
      "Built and deployed an internal web application to centralized contract and vendor workflows, reducing response latency by 30% for 400+ consultants and improving cross-team collaboration using SharePoint Components",
      "Defined software architecture and technical requirements in collaboration with cross-functional teams, ensuring modular design and maintainability while aligning with governance and security needs",
    ],
    skills: ["SharePoint", "Web Development", "Software Architecture", "Cross-functional Collaboration"],
  },
  {
    title: "Technical Functional Consultant",
    company: "Government of Canada - Vendor Management",
    location: "Ottawa, Hybrid",
    startDate: "Jan 2024",
    endDate: "Aug 2024",
    type: "Full-time",
    description: [
      "Automated cost and usage analysis across departments by building Excel-based reporting tools using VBA, enabling data-driven budget optimization and informed technical decision-making for senior management",
      "Conducted recurring usability and requirements reviews for internal software tools, producing 100+ data-driven reports using Power Query and IBM Jazz Platform to support system improvements",
    ],
    skills: ["VBA", "Power Query", "Excel", "IBM Jazz Platform", "Data Analysis"],
  },
  {
    title: "Web Developer",
    company: "Philippine Center Canada - Non-Profit",
    location: "Ottawa, Hybrid",
    startDate: "Jan 2024",
    endDate: "Apr 2024",
    type: "Part-time",
    description: [
      "Led end-to-end development of the Immigrant Information Database, a front-end web solution supporting 300+ community members with centralized immigration resources",
      "Improved accessibility for 300+ users by implementing WCAG-compliant features in existing UI components, ensuring a more inclusive user experience",
    ],
    skills: ["Web Development", "WCAG Compliance", "Accessibility", "Front-end Development"],
  },
  {
    title: "Technical Incident Analyst",
    company: "Government of Canada - Digital Services Branch",
    location: "Ottawa, Hybrid",
    startDate: "May 2022",
    endDate: "Aug 2023",
    type: "Full-time",
    description: [
      "Collaborated within cross-functional Scrum teams using Jira and incident-triage workflows to diagnose and resolve system outages, ensuring service reliability of 5 servers of major systems",
    ],
    skills: ["Jira", "Scrum", "Incident Management", "System Reliability"],
  },
];
