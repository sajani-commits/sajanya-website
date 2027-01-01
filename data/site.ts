export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://sajanyanandakumar.online").replace(/\/+$/, ""),
  name: "Sajanya Nandakumar",
  firstName: "Sajanya",
  tagline: "Business Analysis & Project Management Portfolio",
  title: "Sajanya Nandakumar | Business Analyst & Project Manager",
  description:
    "Business analyst in Sri Lanka who also manages the project. See Sajanya Nandakumar's case studies in requirements gathering, delivery and coordination.",
  keywords: [
    "business analyst Sri Lanka",
    "business analyst Colombo",
    "junior business analyst",
    "project management Sri Lanka",
    "project coordinator Colombo",
    "requirements gathering",
    "requirements documentation",
    "stakeholder management",
    "CRM and lead management",
    "Sajanya Nandakumar",
  ],
  email: "sajanyaaa28@gmail.com",
  phone: "+94 77 441 5047",
  phoneHref: "tel:+94774415047",
  location: "Kandana, Sri Lanka",
  linkedin: "https://www.linkedin.com/in/sajanya-nandu-/",
  cv: "/Sajanya_Nandakumar_CV.pdf",
  // Shown next to the contact form. Change it here if you need more or less time.
  replyPromise: "I reply within 2 working days.",
};

export const navigation = [
  { id: "about", label: "About", href: "/#about" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "projects", label: "My Projects", href: "/#projects" },
  { id: "blog", label: "Blog", href: "/blog" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

export type SectionId = (typeof navigation)[number]["id"];
