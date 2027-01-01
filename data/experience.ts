export const stats = [
  { value: 15, suffix: "+", label: "Websites & projects", side: "left" },
  { value: 10, suffix: "+", label: "Timelines met", side: "left" },
  { value: 25, suffix: "+", label: "Projects delivered", side: "left" },
  { value: 40, suffix: "+", label: "Processes optimized", side: "left" },
  { value: 100, suffix: "+", label: "Client meetings", side: "right" },
  { text: "Cross-team", label: "Coordination", side: "right" },
  { value: 50, suffix: "+ Specs", label: "User stories", side: "right" },
  { text: "CRM tools", label: "Experienced in CRM tools", side: "right" },
] satisfies Stat[];

export type Stat = { label: string; side: "left" | "right" } & (
  | { value: number; suffix: string; text?: undefined }
  | { text: string; value?: undefined; suffix?: undefined }
);

export const about = [
  "I'm an Information Technology undergraduate at the University of Colombo School of Computing, building my career in Business Analysis and Project Management through hands-on experience in requirements gathering, software project coordination, and collaboration across teams.",
  "What I bring is a combination of business understanding, structured thinking, and a practical approach to getting work done.",
  "My experience across Business Analysis, project coordination, CRM, digital sales, and operations has helped me understand projects from more than one perspective, covering not just what needs to be delivered, but also the people, processes, and business expectations behind it.",
];

export const roles = [
  {
    id: "zincat",
    company: "Zincat Technologies",
    period: "June 2026 to Present",
    title: "Business Analyst & Project Management Intern",
    subtitle: "Zincat Technologies, June 2026 to Present",
    summary: "Coordinating client website projects from initial discussion to project delivery",
    duties: [
      "Gathered client requirements through discussions to understand business needs and project expectations.",
      "Documented requirements into structured specifications and actionable development tasks.",
      "Planned project activities, prioritised tasks and coordinated timelines across ongoing projects.",
      "Coordinated communication between clients and development teams and communicated requirement adjustments.",
      "Clarified client expectations and aligned project activities accordingly.",
      "Followed up on development tasks, outstanding items and deadlines to keep projects progressing.",
      "Monitored project progress, identified delivery concerns and escalated issues when necessary.",
    ],
  },
  {
    id: "russells",
    company: "Russell's (Pvt) Ltd",
    period: "2026, 6 months",
    title: "Operations & Digital Sales Associate",
    subtitle: "Russell's (Pvt) Ltd., 2026, 6 months",
    summary:
      "Managed digital sales activities and order operations, coordinating fulfilment across multiple departments while supporting customer acquisition and conversion.",
    duties: [
      "Coordinated customer orders across Finance, Production, Marketing and Delivery, resolving information gaps and dispatch delays.",
      "Maintained customer enquiries and lead records in the CRM, following up from initial contact through conversion.",
      "Guided customers through website and social media enquiries, assisting with product selection and purchasing decisions.",
      "Monitored digital campaign performance and tracked lead-conversion trends.",
    ],
  },
];

export const skillGroups = [
  {
    title: "Business Analysis",
    skills: [
      "Requirements Elicitation",
      "Requirements Analysis",
      "Requirements Documentation",
      "Business Process Analysis",
    ],
  },
  {
    title: "Project Management",
    skills: [
      "Project Planning",
      "Scope and Change Management",
      "Task Prioritisation",
      "Timeline Management",
      "Progress Tracking",
    ],
  },
  {
    title: "Delivery and Coordination",
    skills: [
      "Stakeholder Management",
      "Cross-functional Coordination",
      "Sprint Coordination",
      "Risk & Issue Management",
      "Delivery Management",
    ],
  },
  { title: "Operations", skills: ["Operations Coordination", "Order Management", "Inventory Coordination"] },
  {
    title: "Sales and Customers",
    skills: [
      "Digital Sales",
      "CRM Management",
      "Lead Management",
      "Customer Journey Management",
      "Customer Communication",
    ],
  },
  {
    title: "Marketing and Performance",
    skills: [
      "Campaign Monitoring",
      "Lead Conversion Tracking",
      "Sales Performance Monitoring",
      "Social Media Management",
      "Social Media Content Planning",
    ],
  },
];

export const tools = [
  { name: "Jira", icon: "jira" },
  { name: "Trello", icon: "trello" },
  { name: "Microsoft Project", icon: "microsoft-project" },
  { name: "Gantt charts", icon: "gantt" },
  { name: "Power BI", icon: "power-bi" },
  { name: "Google Analytics", icon: "google-analytics" },
  { name: "Replit", icon: "replit" },
  { name: "CRM & ERP Systems", icon: "crm" },
  { name: "Claude", icon: "claude" },
  { name: "Google AI Studio", icon: "google-ai-studio" },
  { name: "Visual Studio Code", icon: "vs-code" },
];
