export type Post = {
  slug: string;
  title: string;
  category: "Industry news" | "Problem & solution";
  description: string;
  keyword: string;
  image: string;
  minutes: number;
  publishedAt: string;
  /** Paragraphs. Links use the [label](/path) format. */
  body: string[];
  sources: { name: string; url: string }[];
};

export const posts: Post[] = [
  {
    slug: "ai-agents-project-management-business-analysts",
    title: "AI Agents Are Joining Project Teams. Here's What Changes for Business Analysts",
    category: "Industry news",
    description: "AI agents now draft reports and chase updates. A business analyst explains what they take over, what they can't, and the skills that matter more in 2026.",
    keyword: "AI agents in project management",
    image: "/images/blog/ai-agents.jpg",
    minutes: 3,
    publishedAt: "2026-11-28",
    body: [
      "AI agents in project management are no longer a future idea. In June 2026 Asana announced Agentic Work Management, which puts people and AI agents on the same project plan. Notion, ClickUp and monday.com have released their own agents too. Gartner expects 40% of enterprise apps to include task-specific AI agents by the end of 2026, up from under 5% in 2025.",
      "The reason is simple: a lot of project work is repetitive coordination. Wellingtone's 2026 State of Project Management report found that 72% of project professionals still spend at least half a day every month collating reports by hand. Agents can now draft status reports, chase missing updates, flag risks and prepare task changes for someone to approve.",
      "The tools are moving faster than the rules for using them, though. In the SAP LeanIX Agentic AI Survey 2026, 98% of companies had deployed or planned AI agents, but only 17% could see how those agents were performing. Almost half had no clear roles for managing them. Smartsheet's 2026 report tells the same story: 97% of project and portfolio professionals are experimenting with AI, yet only 46% trust it to act without supervision.",
      "This is where business analysts become more important, not less. An agent can chase a late task, but it cannot tell whether the task still matters after a client changes direction. It can summarise a meeting, but it cannot notice that two stakeholders left with different ideas of \"done\". Deciding what an agent should do, which rules it follows and when a person must step in is requirements work. It is exactly what BAs already do.",
      "I see this in my own work. On client website projects at Zincat Technologies, most of my time went into following up on tasks, tracking deadlines and keeping clients and developers clear on what came next. An agent could take over the reminders. It could not make the judgment calls: whether a delay put a deadline at risk, who needed to hear about it, and what to change. You can see how I handled that in my [Issue and Risk Management](/projects/issue-risk) project.",
      "The practical lesson for 2026 is to let agents handle the routine updates and spend the time saved on judgment, relationships and clear requirements. The BAs and project managers who do well with AI will be the ones who can tell an agent exactly what to do and recognise when it gets things wrong. If your team is adopting these tools and needs someone who can bridge the business and the technology, [get in touch](/#contact).",
    ],
    sources: [
      {
        name: "The Digital Project Manager",
        url: "https://thedigitalprojectmanager.com/project-management/project-management-software-trends/",
      },
      {
        name: "Rework (Gartner forecast)",
        url: "https://resources.rework.com/tools/ai-agents/best-ai-agents-for-project-management-2026",
      },
      {
        name: "ClickUp (Wellingtone 2026)",
        url: "https://clickup.com/blog/ai-agents-for-project-management/",
      },
      {
        name: "PMI (SAP LeanIX survey)",
        url: "https://www.pmi.org/fr-fr/about/press-media/2026/project-management-institute-helps-a-growing-profession-deliver-greater-value",
      },
      {
        name: "Smartsheet 2026 PPM report",
        url: "https://www.smartsheet.com/ppm-priorities-report-2026-mobile",
      },
    ],
  },
  {
    slug: "sri-lanka-ict-exports-business-analyst-careers",
    title: "Sri Lanka's IT Exports Just Overtook Tea. What It Means for Young BAs and Project Managers",
    category: "Industry news",
    description: "Sri Lanka's ICT exports passed tea earnings in early 2026. Here's why that matters for business analysts and project managers starting their careers.",
    keyword: "Sri Lanka IT industry",
    image: "/images/blog/sri-lanka.jpg",
    minutes: 2,
    publishedAt: "2026-11-28",
    body: [
      "Sri Lanka's IT industry reached a milestone in 2026. Export Development Board data shows ICT and BPM exports earned about USD 581.7 million from January to April 2026. Tea earned about USD 451.58 million over the same period, so for the first time tech brought in more. The Computer Society of Sri Lanka now ranks ICT as the country's third-largest export sector.",
      "The growth is real, too. The Sunday Morning reported that ICT/BPM export earnings grew by more than 22% compared with the same months a year earlier. Sri Lankan companies are also chasing new markets. At Japan IT Week in April 2026, ten local ICT firms built a potential business pipeline of more than USD 2 million.",
      "Why does this matter beyond developers? Selling software to clients in Japan, Europe or anywhere else means understanding needs across languages, time zones and business cultures. Every overseas contract depends on someone who can turn a client's goals into clear requirements and keep delivery on track. That is the job of business analysts and project managers.",
      "Industry leaders are already warning about a skills gap. FITIS points out that neighbouring countries are competing hard for the same digital talent and investment. If Sri Lanka wants to move beyond outsourcing towards building products, it needs more people who understand both the business and the technology.",
      "For young professionals, the message is encouraging. You do not need to be a senior consultant to add value. In my own work at Zincat Technologies I gathered requirements from clients, turned them into tasks for developers and tracked delivery across several projects at once. Before that, at Russell's, I tracked orders across four departments and followed enquiries through a CRM. These are the everyday skills that make a growing tech export industry work. You can see the full picture in my [Experience](/#experience) section.",
      "The tea industry built Sri Lanka's reputation abroad over 150 years. The tech industry is now doing the same, and it needs people who can connect clients to delivery. If you are building a team in Sri Lanka or working with Sri Lankan developers, I would be glad to [talk](/#contact).",
    ],
    sources: [
      {
        name: "Ada Derana Biz (EDB data)",
        url: "https://bizenglish.adaderana.lk/ict-bpm-exports-surpassing-tea-signals-sri-lankas-digital-economy-potential-fitis/",
      },
      {
        name: "Ada Derana Biz (CSSL)",
        url: "https://bizenglish.adaderana.lk/ict-exports-rise-to-become-sri-lankas-third-largest-export-sector-cssl-calls-for-human-centric-digital-transformation/",
      },
      {
        name: "The Morning",
        url: "https://www.themorning.lk/articles/EioTtmhgvS56OZfuN95w",
      },
      {
        name: "Daily FT (Japan IT Week)",
        url: "https://www.ft.lk/it-telecom-tech/Sri-Lankan-tech-companies-secure-2-m-in-deals-at-Japan-IT-Week/50-791184",
      },
      {
        name: "Daily FT (FITIS)",
        url: "https://www.ft.lk/front-page/FITIS-says-ICT-BPM-exports-surpassing-tea-signals-digital-economy-potential/44-792666",
      },
    ],
  },
  {
    slug: "scope-creep-software-projects-handle-changes",
    title: "Scope Creep in Small Software Projects: 3 Ways to Handle Mid-Project Changes",
    category: "Problem & solution",
    description: "More than half of projects suffer from scope creep. Compare three ways to handle mid-project changes and learn the one that protects scope and deadlines.",
    keyword: "scope creep",
    image: "/images/blog/scope-creep.jpg",
    minutes: 3,
    publishedAt: "2026-11-28",
    body: [
      "Scope creep rarely arrives as one big request. It starts with \"Can we just add a small section?\", then \"Could the form also send an email?\", then \"While you're at it, can it work in Sinhala too?\" Each request sounds harmless. Weeks later, the project has grown well past what was agreed, the deadline is the same, and nobody can say exactly when it happened.",
      "This is one of the most common problems in project work. PMI's Pulse of the Profession found that 52% of projects experienced scope creep or uncontrolled changes, up from 43% five years earlier. Small software and website projects are especially exposed, because the team is small, the client relationship is close and saying no feels awkward. The cost goes beyond extra hours. Developers rush, quality drops, deadlines move, and the client is disappointed by a delay they partly caused but don't remember causing.",
      "The root cause is usually not the change itself. Clients are allowed to change their minds, and often the change is a good idea. The real problem is that changes are handled informally, in a WhatsApp message or a quick call, so the client, the developers and the project lead each end up with a different picture of the project.",
      "There are three common ways teams respond. The first is to refuse every change after sign-off. It protects the timeline, but it frustrates clients and can produce a product that no longer fits their needs. The second is to accept every change to keep the client happy. It feels friendly at first, but it is the fastest route to missed deadlines and burnt-out developers. The third is to document each change, explain its impact on scope and timeline, and get the client's confirmation before any work starts.",
      "The third option is the best because it keeps flexibility and control together. The client still gets the changes they need, but they decide with the full picture: \"Yes, we can add this, and it moves delivery by four days.\" Often that one sentence is enough for the client to reprioritise. PMI's 2024 research supports this people-first approach: organisations that invest in skills like communication saw scope creep in 28% of projects, against 40% for those that don't.",
      "This is how I handled requirement changes on client website projects at Zincat Technologies. Every change was written down, clarified with the client, turned into clear development tasks and explained in terms of scope and timeline before the work continued. The impact goes beyond one project. Clients learn that changes have a cost, developers get clear instructions instead of guesses, and the whole team trusts the plan again. You can read the full process on my [Requirement Change Management](/projects/requirement-change) page, or [contact me](/#contact) if your projects keep growing beyond their scope.",
    ],
    sources: [
      {
        name: "PMI: Scope Patrol (Pulse 2018)",
        url: "https://www.pmi.org/learning/library/scope-creep-rising-11308",
      },
      {
        name: "DesignRush (PMI 2024 power skills)",
        url: "https://news.designrush.com/avoid-scope-creep-how-bop-design-keeps-b2b-projects-on-track",
      },
    ],
  },
  {
    slug: "pmp-exam-changes-2026-project-managers",
    title: "The 2026 PMP Exam Update Shows What Project Leaders Need Now",
    category: "Industry news",
    description: "The new PMP exam launched in July 2026 with more weight on business environment, AI and stakeholders. What the shift says about modern project work.",
    keyword: "PMP exam changes 2026",
    image: "/images/blog/pmp-exam.jpg",
    minutes: 2,
    publishedAt: "2026-11-28",
    body: [
      "The PMP exam changed in 2026, and it says a lot about where project management is heading. PMI launched the updated Project Management Professional exam on 9 July 2026, built around the PMBOK Guide 8th edition. According to Simpliaxis, the Business Environment domain jumped from 8% of the exam to 26%. People and Process now take smaller shares.",
      "In plain words, PMI wants project managers who understand why a project exists, not just how to run it. PMI says the new exam also brings AI, sustainability and stakeholder engagement into project scenarios, instead of treating them as separate topics. PMI's own blog describes the update as more focus on business context, stakeholder alignment and sound decisions.",
      "This shift brings project management much closer to business analysis. Knowing the business goal behind a project, the value it should deliver and the people it affects used to sound like the BA's job. Now it sits at the centre of the world's best-known project management certification.",
      "The update reflects a real problem. Many projects finish on schedule but still miss the point, because nobody kept checking whether the work still matched the business need. A timeline can be perfect while the product is wrong. The new exam pushes project managers to connect every task back to its purpose.",
      "I saw this on client website projects at Zincat Technologies. Each client had different business needs, people and deadlines, so a single template never worked. Delivering on time mattered, but so did understanding what each client wanted their website to achieve, and clarifying it before the developers started. My [Client Website Projects](/projects/client-websites) page shows how I balanced both across several projects at once.",
      "Whether or not you plan to sit the PMP, the update is a useful checklist. Understand the business, keep stakeholders aligned, use AI with good judgment and measure value, not just output. If you need someone who works that way on your projects, [let's talk](/#contact).",
    ],
    sources: [
      {
        name: "PMI: What's new in the updated PMP exam",
        url: "https://www.pmi.org/certifications/project-management-pmp/new-exam",
      },
      {
        name: "PMI blog: What the 2026 PMP update says about project leadership",
        url: "https://www.pmi.org/blog/blog-posts/2026/04/16/19/00/pmp-exam-change",
      },
      {
        name: "PMI: What's new",
        url: "https://www.pmi.org/whats-new",
      },
      {
        name: "Simpliaxis: PMP exam changes 2026",
        url: "https://www.simpliaxis.com/resources/pmp-exam-changes--pmbok-exam-content-outline",
      },
    ],
  },
  {
    slug: "requirements-gathering-techniques-vague-client-ideas",
    title: "When Clients Can't Explain What They Want: Turning Vague Ideas into Clear Requirements",
    category: "Problem & solution",
    description: "Nearly half of failed projects trace back to poor requirements. Compare three requirements gathering approaches and the one that turns vague ideas into specs.",
    keyword: "requirements gathering techniques",
    image: "/images/blog/vague-requirements.jpg",
    minutes: 3,
    publishedAt: "2026-11-28",
    body: [
      "\"I want something like that website, but better.\" \"Students should be able to pay online.\" \"Just make it easy to use.\" Every business analyst has heard sentences like these. The client knows what problem they want solved, but not how to describe a system that solves it. The real requirements sit somewhere between what they say and what they actually need.",
      "This is not a small problem. PMI's research found that nearly half (47%) of unsuccessful projects fail to meet their goals because of poor requirements management. Vague requirements cause trouble at every later stage. Developers build what they guess the client meant. The client sees the result and says, \"That's not what I asked for.\" The team rebuilds, the budget stretches and trust between the two sides weakens. The later a misunderstanding is found, the more it costs to fix.",
      "It gets worse when several systems are involved. On an education platform I worked on, one website had to connect online student payments, a learning management system and an institute management system, all through a single payment gateway. If the payment requirements were unclear in one part, payments could break in the others.",
      "There are three common ways to deal with vague requirements. The first is to start building and let the client react to what they see. It feels fast, but every reaction becomes rework. The second is to hand the client a long requirements template to fill in. It looks thorough, but most clients don't know how to answer technical questions, so the gaps just move onto paper. The third is a guided process: ask about the business goal, walk through real scenarios with the client, write the requirements in plain language and confirm them before development begins.",
      "The guided approach works best because it meets clients where they are. Instead of \"What payment features do you need?\", you ask \"Walk me through what happens when a student pays their fees.\" The answers reveal the real requirements, including the edge cases nobody thought to mention, such as a failed payment, a refund or a student enrolled in two courses. Writing them down in plain language means the client can actually check them.",
      "On the education platform at Zincat Technologies, I gathered and documented requirements across all four systems and defined the payment flow so each system handled payments the same way. Settling those requirements early meant the parts could be built to work together, instead of being fixed after launch. Clear requirements change the whole project: developers build with confidence, clients see what they expected, and money goes into building rather than rebuilding. Read the full story on my [Education Institute Platform](/projects/education-platform) page, or [get in touch](/#contact) if your next project starts with a vague idea.",
    ],
    sources: [
      {
        name: "PMI: Requirements Management, Pulse of the Profession",
        url: "https://www.pmi.org/learning/thought-leadership/pulse/core-competency-project-program-success",
      },
      {
        name: "PMI: Requirements management survey",
        url: "https://www.pmi.org/learning/library/requirements-management-survey-13449",
      },
    ],
  },
  {
    slug: "pmi-pulse-of-the-profession-2026-project-complexity",
    title: "Projects Are Getting Harder. Lessons from PMI's Pulse of the Profession 2026",
    category: "Industry news",
    description: "81% of project professionals say projects are more complex. What PMI's 2026 research found, and practical ways to manage complexity on real projects.",
    keyword: "project complexity",
    image: "/images/blog/complexity.jpg",
    minutes: 2,
    publishedAt: "2026-11-28",
    body: [
      "Project complexity is now the norm, not the exception. PMI's Pulse of the Profession 2026 found that 81% of project professionals say their projects have become more complex in recent years. 37% call it a significant increase. Almost every respondent (97%) managed at least one complex project in the past year, and more than half of all projects now count as complex.",
      "PMI groups the causes into three areas. Organisational complexity covers unclear governance, siloed teams and misaligned goals. Environmental complexity covers AI, changing regulations and global instability. Human complexity covers the people side: different expectations, priorities and ways of working.",
      "The cost is real. Complex projects drift, deadlines slip and teams burn out because they spend their energy reacting instead of planning. The research also brings good news: teams that handle complexity well are five times more likely to deliver successful projects. So complexity does not decide the outcome. How a team responds to it does.",
      "What separates those teams is a shift from managing tasks to managing systems. Instead of watching one task list, they look at how people, dependencies and decisions connect. They engage stakeholders in phases, raise risks early and keep checking that the work still matches the goal. None of this needs expensive software. It needs habits.",
      "I learned this running several client websites at the same time at Zincat Technologies. Each project was manageable on its own, but together they competed for the same developers, and one client's delay could push back another's deadline. What worked was keeping every project's requirements, tasks and deadlines visible in one place, and following up before small delays grew. My [Client Website Projects](/projects/client-websites) page explains how I did it.",
      "Complexity will keep growing, especially as AI changes how work gets done. PMI also estimates the world will need up to 30 million more project professionals by 2035. The people who learn to see the whole system, not just their own tasks, will be the ones teams rely on. If that is the kind of person your projects need, [send me a message](/#contact).",
    ],
    sources: [
      {
        name: "PMI press release: Pulse of the Profession 2026",
        url: "https://www.pmi.org/about/press-media/2026/pulse-why-complex-projects-fail-best-practices-are-not-enough-system-thinking",
      },
      {
        name: "Business Wire",
        url: "https://www.businesswire.com/news/home/20260512300475/en/Why-Complex-Projects-Fail-Best-Practices-Are-Not-Enough-System-Thinking-Gives-Your-Team-the-Edge",
      },
      {
        name: "PMI report page",
        url: "https://www.pmi.org/learning/thought-leadership/driving-success-in-complex-projects",
      },
      {
        name: "PMI talent gap",
        url: "https://www.pmi.org/fr-fr/about/press-media/2026/project-management-institute-helps-a-growing-profession-deliver-greater-value",
      },
    ],
  },
  {
    slug: "stakeholder-communication-project-status-updates",
    title: "Status Updates Nobody Reads: How to Keep Clients and Developers Aligned",
    category: "Problem & solution",
    description: "Poor communication puts more than half of project budgets at risk. Compare three ways to share project updates and the one that keeps everyone aligned.",
    keyword: "stakeholder communication",
    image: "/images/blog/status-updates.jpg",
    minutes: 3,
    publishedAt: "2026-11-28",
    body: [
      "Most project updates fail quietly. A long email goes out on Friday, the client skims the first line, the developer doesn't open it, and on Monday someone asks, \"So where are we with this?\" The update was sent, but nobody actually understood it. Over time, the gap between what was reported and what people know keeps growing.",
      "PMI has measured how expensive this is. Its research found that ineffective communication puts 56% of project budgets at risk, and that poor communication is the main reason a project fails about one time in three. On client projects the warning signs are easy to spot. Clients start asking anxious questions because they can't see progress. Developers wait on answers nobody knew they needed. Decisions sit with someone who doesn't realise they are blocking the work. Small misunderstandings become delays, and delays become difficult conversations.",
      "The problem is rarely that nobody communicates. It is that updates are written for the sender, not the reader. A developer needs to know what is blocked and who can unblock it. A client wants to know whether the project is on track and whether anything is needed from them. One long message trying to serve both usually serves neither.",
      "There are three common fixes. The first is more meetings, which keeps people informed but eats the time they need to do the work. The second is detailed reports full of task lists and percentages, which look professional but are rarely read in full. The third is short, regular updates built around three questions: what is done, what is next, and what needs attention from whom.",
      "The short three-question update works best because anyone can understand it without knowing the whole project. It brings dependencies to the surface (\"The homepage is waiting on your logo files\") and turns updates into action, not just information. It is also quick to write, so it actually gets sent every week.",
      "This is how I kept clients and developers aligned on website projects at Zincat Technologies. I shared progress updates, pointed out dependencies between tasks and highlighted what needed attention next, written simply enough for anyone to follow. Both sides always knew the current status and the next step, and the updates doubled as a way to follow up on anything waiting on someone. The impact reaches past a single project: clients who feel informed trust the team, and teams that are trusted get more freedom to do their best work. See how it worked on my [Stakeholder Communication](/projects/stakeholder-communication) page, or [contact me](/#contact) to bring that clarity to your projects.",
    ],
    sources: [
      {
        name: "PMI: The High Cost of Low Performance, communications report",
        url: "https://www.pmi.org/learning/library/communication-11189",
      },
      {
        name: "Kintone (PMI one-third finding)",
        url: "https://blog.kintone.com/business-with-heart/why-projects-fail-poor-communication/",
      },
    ],
  },
  {
    slug: "ai-requirements-gathering-what-it-gets-wrong",
    title: "AI Can Write Requirements Now. Here's What It Still Gets Wrong",
    category: "Industry news",
    description: "AI tools can draft user stories and specs in seconds. A business analyst explains where AI helps with requirements, and the gaps it still leaves behind.",
    keyword: "AI for requirements gathering",
    image: "/images/blog/ai-requirements.jpg",
    minutes: 2,
    publishedAt: "2026-11-28",
    body: [
      "AI for requirements gathering has gone mainstream in 2026. PMI's latest research found that 77% of project professionals use AI for research, analysis and information gathering, and many also use it for documentation. Ask a tool like Claude or ChatGPT for user stories for a booking website, and you will get a neat list in seconds.",
      "That speed is useful. AI is good at turning rough meeting notes into structured requirements, suggesting acceptance criteria, spotting missing fields in a form and drafting the first version of a spec. For a busy BA, it removes the blank-page problem and saves hours of formatting.",
      "The problem is that requirements are not mainly a writing task. They are an understanding task. AI can only work with what it is given, and clients rarely say everything they mean in the first meeting. It cannot see the frustration in a client's voice, notice that the finance team was never consulted, or know that a \"simple\" change will affect a payment flow shared by three other systems.",
      "AI also writes with confidence even when it is guessing. It may invent a requirement that sounds reasonable but that nobody asked for, or miss an edge case that only someone close to the business would know. PMI's research on requirements found that nearly half of unsuccessful projects miss their goals because of poor requirements management. Polished but wrong requirements make that problem worse, not better.",
      "The best approach is to use AI for drafting and keep people responsible for confirming. In my work at Zincat Technologies, the most valuable part of requirements work came after the first draft. When a client changed what they wanted mid-project, I wrote down the change, checked that I had understood it correctly and explained the impact on scope and timeline before work continued. My [Requirement Change Management](/projects/requirement-change) page walks through that process. No AI tool did that confirmation step for me, and it is the step that keeps projects on track.",
      "AI will keep getting better at writing requirements. But the BA's real value was never the writing. It is asking the right questions, noticing what is missing and making sure everyone agrees on the same thing. If you want someone who combines AI tools with that human check, [get in touch](/#contact).",
    ],
    sources: [
      {
        name: "PMI: AI fluency plus human judgment",
        url: "https://www.pmi.org/about/press-media/2026/project-management-institute-helps-a-growing-profession-deliver-greater-value",
      },
      {
        name: "PMI: Requirements Management, Pulse of the Profession",
        url: "https://www.pmi.org/learning/thought-leadership/pulse/core-competency-project-program-success",
      },
    ],
  },
  {
    slug: "why-website-projects-miss-deadlines",
    title: "Why Website Projects Miss Deadlines, and the Fix That Actually Works",
    category: "Problem & solution",
    description: "Nearly half of projects finish late. Find out why website projects miss deadlines, compare three common fixes, and see the one that keeps delivery on track.",
    keyword: "website project deadlines",
    image: "/images/blog/deadlines.jpg",
    minutes: 3,
    publishedAt: "2026-11-28",
    body: [
      "A website project rarely misses its deadline in one dramatic moment. It slips a day at a time. The client sends content two days late. A developer waits for the login details of the old hosting account. A design approval sits in someone's inbox over a long weekend. None of these feels serious on its own, but together they turn a four-week project into an eight-week one.",
      "The numbers show how common this is. PMI's Pulse of the Profession found that nearly half of all projects are not completed on time. The Standish Group's CHAOS research reports that only 31% of software projects succeed on their original scope, schedule and budget. For a web agency, every late project costs more than time. The next project's start date moves, developers juggle overlapping work, and a client who was happy at kickoff starts to lose confidence.",
      "The pressure builds fastest when several projects run at once. Each client has their own requirements, people and deadlines, but they share the same developers. One stuck task can quietly hold up another client's work, and nobody notices until a deadline is already at risk. The real cause is usually not slow work. It is issues that stay invisible for too long: late tasks, dependencies waiting on another person, and gaps in communication between the client and the team.",
      "Teams usually try one of three fixes. The first is setting tighter deadlines to create urgency. It works for a week, then people start to ignore deadlines that never felt realistic. The second is adding more developers, which helps with workload but rarely with delays caused by missing content or unclear requirements. The third is to make every task, dependency and deadline visible in one place, review it often, and follow up the moment something starts to slip.",
      "The third fix works best because it deals with the cause, not the symptom. When outstanding tasks are tracked against the timeline, a late item shows up while there is still time to act. A quick message such as \"We need the product photos by Thursday to keep the launch date\" saves far more time than any extra developer. Escalating early, with a clear explanation of the risk, turns a surprise delay into a decision the client can make.",
      "This is how I handled delivery across several client websites at Zincat Technologies. I tracked tasks, deadlines and deliverables in Jira, Trello, Confluence and Gantt charts, followed up on blockers early and escalated anything that put a timeline at risk. The majority of projects were delivered within agreed timelines. Reliable delivery builds a reputation, and a reputation brings repeat clients and referrals. See how I managed it on my [Issue and Risk Management](/projects/issue-risk) and [Client Website Projects](/projects/client-websites) pages, or [send me a message](/#contact) if your projects keep running late.",
    ],
    sources: [
      {
        name: "Kissflow (PMI Pulse 2018 and Standish CHAOS)",
        url: "https://kissflow.com/workflow/project-management-statistics/",
      },
      {
        name: "DesignRush (Standish CHAOS)",
        url: "https://news.designrush.com/project-success-rate-discovery-phase-scope-creep",
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
