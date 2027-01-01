import { site } from "./site";

export const faqs = [
  {
    question: "What does a business analyst who also manages projects do?",
    answer:
      "I work with the client to understand what they need and turn it into documented specifications and development tasks. Then I plan the work, coordinate the client and the developers, and follow up until it is delivered.",
  },
  {
    question: "What kind of projects are in these case studies?",
    answer:
      "Client website projects, an education platform with online payments, requirement changes, issue and risk management, stakeholder communication, product marketing, CRM enquiry tracking, order fulfilment and campaign reporting.",
  },
  {
    question: "How do you handle requirement changes in the middle of a project?",
    answer:
      "I write the change down, confirm it with the client, and explain how it affects scope and timelines before the work continues. Then I turn it into clear tasks for the developers.",
  },
  {
    question: "Which tools do you use to plan and track projects?",
    answer:
      "Jira, Trello, Confluence, Microsoft Project and Gantt charts for planning and tracking, with Power BI and Google Analytics for reporting.",
  },
  {
    question: "How can I contact you about a role or a project?",
    answer: `Use the contact form on this website, email ${site.email} or message me on LinkedIn. ${site.replyPromise} I am based in ${site.location}.`,
  },
];
