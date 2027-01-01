export type Project = {
  slug: string;
  title: string;
  context: string;
  company: string;
  /** One line shown on the cards. */
  summary: string;
  /** Meta description for search results. */
  description: string;
  body: string[];
  skills: string[];
};

export const projects: Project[] = [
  {
    slug: "client-websites",
    title: "Client Website Projects",
    context: "Multiple clients",
    company: "Zincat Technologies",
    summary: "Running several client websites at once, from the first discussion to delivery.",
    description: "How I ran several client website projects at the same time as a business analyst, from requirements gathering and task planning to deadline tracking.",
    body: [
      "At Zincat Technologies, I worked on several client website projects at the same time, from the first discussion with the client through to delivery. Each client had their own business needs, people and deadlines, so no two projects were the same.",
      "The challenge was keeping every project clear and moving while the others were running alongside it. Clients needed to feel understood, developers needed clear tasks, and deadlines needed to be tracked so nothing was missed.",
      "On the business analysis side, I worked with clients to understand what they needed, clarified their expectations, and turned their requirements into documented specifications and actionable development tasks. On the project side, I planned the work, coordinated tasks between clients and the development team, and followed up on anything outstanding.",
      "I tracked progress against agreed timelines using tools such as Jira, Trello, Confluence and Gantt charts, and kept deadlines and outstanding deliverables visible. The majority of projects were delivered within agreed timelines.",
    ],
    skills: [
      "Requirements gathering",
      "Task planning",
      "Deadline tracking",
    ],
  },
  {
    slug: "education-platform",
    title: "Education Institute Platform",
    context: "Client project",
    company: "Zincat Technologies",
    summary: "One website for student payments, learning and institute management, through a single payment gateway.",
    description: "Requirements and coordination for an education website joining online payments, a learning system and an institute system through one payment gateway.",
    body: [
      "This was a client project at Zincat Technologies. It was a website with online student payments, plus a learning management system and an institute management system, all running on a single payment gateway. In total, four parts had to work together.",
      "All four parts had to work with the single payment gateway, so the payment requirements needed to be clear and consistent across every system before development began. A gap in one system could have affected payments in the others.",
      "I gathered and documented the requirements across the four systems and defined the scope of the payment flow, so each system handled payments in the same way. I also made sure the requirements were clear enough for the developers to build from.",
      "During development, I coordinated with the developers and followed up on tasks so the build stayed in line with the agreed requirements. Settling the payment requirements early meant the four parts could be built to work together.",
    ],
    skills: [
      "Requirements definition",
      "System integration",
      "Developer coordination",
    ],
  },
  {
    slug: "requirement-change",
    title: "Requirement Change Management",
    context: "Client projects",
    company: "Zincat Technologies",
    summary: "Handling mid-project changes without losing track of scope and timelines.",
    description: "How I handle requirement changes in the middle of a project: written change records, client confirmation and a clear view of scope and timeline impact.",
    body: [
      "On client website projects at Zincat Technologies, clients sometimes changed their requirements after the work had already started. A change that sounded small could affect the scope and the timeline of the whole project.",
      "The risk was that changes would be handled informally, so the client, the developers and I would each understand the project differently. That puts scope and agreed timelines at risk, and makes it harder to explain later why a deadline moved.",
      "Whenever a requirement changed, I documented the update, clarified what the client expected, and checked that I had understood the change correctly. I then turned it into clear development tasks the team could act on.",
      "Before the work continued, I explained to the client how the change would affect scope and timelines, so decisions were made with the full picture. This kept the projects moving while every change stayed written down and agreed.",
    ],
    skills: [
      "Change documentation",
      "Client confirmation",
      "Scope and timeline impact",
    ],
  },
  {
    slug: "issue-risk",
    title: "Issue and Risk Management",
    context: "Client projects",
    company: "Zincat Technologies",
    summary: "Spotting late tasks and blockers early, before they slowed delivery.",
    description: "Finding delayed tasks, dependencies and communication gaps early on client website projects, and following them up before they slowed delivery.",
    body: [
      "Across client website projects at Zincat Technologies, several projects ran at the same time, each with its own tasks, people and deadlines. On projects like these, issues such as delayed tasks, dependencies and communication gaps need to be caught and resolved quickly.",
      "Problems that surface late are harder to fix and put agreed timelines at risk. A delayed task can hold up the next one, a dependency waiting on another person can stop work without anyone noticing, and a communication gap between a client and the developers can leave a requirement unclear until it is almost too late.",
      "I identified and followed up on these issues, tracked outstanding tasks, deadlines and deliverables against the agreed timelines, and coordinated corrective actions where needed. Where a requirement was unclear, I clarified it with the client and the developers so the work could continue.",
      "Issues were raised with the people involved and followed up until they were resolved, and I escalated them when they put a timeline at risk. Progress was tracked until the work was back on track, and the majority of projects were delivered within agreed timelines.",
    ],
    skills: [
      "Risk identification",
      "Early follow-up",
      "Escalation",
    ],
  },
  {
    slug: "product-line",
    title: "Product Line Marketing and Lead Generation",
    context: "Product line",
    company: "Zincat Technologies",
    summary: "Running a product line on my own, from marketing to outreach and lead generation.",
    description: "Running a product line independently, covering marketing activity, outreach and lead generation to open up new business opportunities.",
    body: [
      "As part of my role at Zincat Technologies, I independently managed a product line. It needed steady visibility and new business opportunities, and I was responsible for making that happen.",
      "The challenge was that nobody else was running it from one day to the next. Marketing, outreach and lead generation all needed to happen together, and without regular attention the product line would have gone quiet.",
      "I coordinated the marketing activities, carried out outreach, and ran lead generation efforts to develop potential business opportunities. I handled all three myself and kept them moving together.",
      "The work covered the full cycle, from marketing activity to outreach to following up leads. It gave me hands on experience in turning interest into business opportunities.",
    ],
    skills: [
      "Marketing",
      "Outreach",
      "Lead generation",
    ],
  },
  {
    slug: "stakeholder-communication",
    title: "Stakeholder Communication",
    context: "Client projects",
    company: "Zincat Technologies",
    summary: "Keeping clients and the team clear on progress, dependencies and what needed attention.",
    description: "Keeping clients and developers clear on progress, dependencies and next steps with short, simple project updates that anyone could follow.",
    body: [
      "On client website projects at Zincat Technologies, the client and the development team both needed to know where a project stood. Keeping them clear on progress, dependencies and what needed attention was a regular part of my work.",
      "When updates are missing or late, clients start to wonder about progress and developers are unsure what is waiting on them. Small misunderstandings then turn into delays.",
      "I shared progress updates with clients and the team, pointed out dependencies between tasks, and highlighted what needed attention next. I kept the updates simple and clear, so anyone could understand them without knowing the full project background.",
      "Both sides stayed clear on the current status and the next step. I also used these updates to follow up on anything that was waiting on someone.",
    ],
    skills: [
      "Progress monitoring",
      "Stakeholder updates",
      "Dependency tracking",
    ],
  },
  {
    slug: "crm-enquiry",
    title: "CRM Enquiry Tracking",
    context: "Sales operations",
    company: "Russell's (Pvt) Ltd",
    summary: "Tracking every enquiry in the CRM, from first contact to sale.",
    description: "Tracking website and social media enquiries in a CRM from first contact to completed sale, with a follow-up record for every lead.",
    body: [
      "At Russell's (Pvt) Ltd, enquiries came in from the website and social media, and each one could become a sale. My role was to keep track of every one of them.",
      "Without a clear record, an enquiry can be forgotten after the first reply, and a sale is lost without anyone noticing. Enquiries needed to be tracked all the way from first contact to a completed sale.",
      "I maintained enquiry and lead records in the CRM and tracked the follow ups for each one. I also guided customers who contacted us through the website and social media through product selection to purchase.",
      "Every enquiry was tracked from first contact to conversion, which gave a clear view of where each lead stood. This work built my understanding of how a sales process moves through its stages.",
    ],
    skills: [
      "CRM records",
      "Follow-up tracking",
      "Lead conversion",
    ],
  },
  {
    slug: "order-fulfilment",
    title: "Order Fulfilment Coordination",
    context: "Operations",
    company: "Russell's (Pvt) Ltd",
    summary: "Getting the right information to four departments at the right time.",
    description: "Coordinating orders across Finance, Production, Marketing and Delivery, and closing information gaps before they delayed dispatch.",
    body: [
      "At Russell's (Pvt) Ltd, every order depended on four departments: Finance, Production, Marketing and Delivery. Each one held a piece of the information needed to complete the order.",
      "When one department did not have the right information at the right time, an order could be delayed at dispatch. These information gaps were easy to miss, because each team only saw its own part.",
      "I coordinated order fulfilment across the four departments, found where information was missing, and followed up so each team had what it needed.",
      "Information gaps were resolved before they delayed dispatch. This taught me how to work across teams to keep a process moving.",
    ],
    skills: [
      "Cross-team coordination",
      "Information flow",
      "Dispatch follow-up",
    ],
  },
  {
    slug: "campaign-reporting",
    title: "Digital Campaign Reporting",
    context: "Digital sales",
    company: "Russell's (Pvt) Ltd",
    summary: "Tracking which products and campaigns turned interest into sales.",
    description: "Monitoring digital campaigns and lead conversion trends to show which products and campaigns turned customer interest into sales.",
    body: [
      "In my digital sales role at Russell's (Pvt) Ltd, products were promoted through digital campaigns, and the business needed to know which of them were working.",
      "Interest in a campaign does not always lead to a sale. The challenge was telling apart the products and campaigns that only drew attention from the ones that turned enquiries into sales.",
      "I monitored digital campaign performance and tracked which products and campaigns drew customer interest. I also followed lead conversion trends to see which enquiries ended in a sale.",
      "This gave the sales work a clearer picture of what was working and what was not. It also taught me to read data and turn it into simple findings that others can act on.",
    ],
    skills: [
      "Campaign monitoring",
      "Conversion trends",
      "Reporting",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
