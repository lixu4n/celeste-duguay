export interface Experience {
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  type: "Full-time" | "Part-time" | "Contract/It-01" | "Contract/It-02" | "Internship" | "Internship/Part-Time";
  description: string[];
  skills?: string[];
}

export const experiences: Experience[] = [
  {
    title: "Associate Technical Consultant",
    company: "SAS Institute",
    location: "Ottawa",
    startDate: "June 2025",
    endDate: "Present",
    type: "Full-time",
    description: [
      "🚀 Designed and implemented Python CLI tools to automate recurring platform configuration workflows, reducing 30+ manual configuration changes and improving developer productivity ",
      "🚀 Improved production deployment reliability by building validation checks for Kubernetes-based configurations, reducing post-deployment issues",
      "🚀 Completed intensive hands-on training in analytics platforms, machine learning, cloud-native deployments and Kubernetes-based administration",
    ],
    skills: ["Python", "SAS Viya", "Kubernetes", "Cloud-Native Deployments", "Machine Learning"],
  },
  {
    title: "Information System Analyst",
    company: "Government of Canada - Vendor Management",
    location: "Ottawa",
    startDate: "Jan 2025",
    endDate: "Apr 2025",
    type: "Contract/It-02",
    description: [
      "🚀  Built and optimized automated data workflows using VBA and Power Query to improve SLA response and resolution times by 20%",
      "🚀  Ensured data quality and SLA compliance by validating service metrics and reporting pipelines against government service standards",
    ],
    skills: ["Power Query", "VBA", "Excel", "Process Automation"],
  },
  {
    title: "Web Developer",
    company: "Government of Canada - Vendor Management",
    location: "Ottawa",
    startDate: "Sept 2024",
    endDate: "Dec 2024",
    type: "Internship",
    description: [
      "🚀  Built and deployed an internal web application to centralized contract and vendor workflows, reducing response latency by 30% for 400+ consultants and improving cross-team collaboration using SharePoint Components",
      "🚀  Defined software architecture and technical requirements in collaboration with cross-functional teams, ensuring modular design and maintainability while aligning with governance and security needs",
    ],
    skills: ["SharePoint", "Web Development", "Software Architecture", "Cross-functional Collaboration"],
  },
  {
    title: "Technical Functional Consultant",
    company: "Government of Canada - Vendor Management",
    location: "Ottawa",
    startDate: "Jan 2024",
    endDate: "Aug 2024",
    type: "Internship/Part-Time",
    description: [
      "🚀  Automated cost and usage analysis across departments by building Excel-based reporting tools using VBA, enabling data-driven budget optimization and informed technical decision-making for senior management",
      "🚀  Conducted recurring usability and requirements reviews for internal software tools, producing 100+ data-driven reports using Power Query and IBM Jazz Platform to support system improvements",
    ],
    skills: ["VBA", "Power Query", "Excel", "IBM Jazz Platform", "Data Analysis"],
  },
  {
    title: "Web Developer",
    company: "Philippine Center Canada - Non-Profit",
    location: "Ottawa",
    startDate: "Jan 2024",
    endDate: "Apr 2024",
    type: "Part-time",
    description: [
      "🚀  Led end-to-end development of the Immigrant Information Database, a front-end web solution supporting 300+ community members with centralized immigration resources",
      "🚀  Improved accessibility for 300+ users by implementing WCAG-compliant features in existing UI components, ensuring a more inclusive user experience",
    ],
    skills: ["Web Development", "WCAG Compliance", "Accessibility", "Front-end Development", "JavasScript/TypeScript", "Figma"],
  },
  {
    title: "Technical Incident Analyst",
    company: "Government of Canada - Digital Services Branch",
    location: "Ottawa, Hybrid",
    startDate: "May 2022",
    endDate: "Aug 2023",
    type: "Contract/It-01",
    description: [
      "🚀 Resolved system outages by collaborating in cross-functional Scrum teams using Jira and incident triage workflows, supporting service availability across 5+ critical servers of major departments",
      "🚀 Administered and reported on directory systems supporting 10K+ users, generating 25+ weekly KPI reports to monitor access, performance, and incident trends",
    ],
    skills: ["Jira", "Scrum", "Incident Management", "Splunk"],
  },
];
