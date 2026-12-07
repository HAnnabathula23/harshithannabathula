// All of the site's text lives here. Edit this file to change what the pages say;
// the layout in app/ never needs to change for content updates.
//
// Everything below is PLACEHOLDER text: replace it with your own.

export type Link = { label: string; href: string };

export type Role = {
  title: string;
  company: string;
  href: string;
  years: string;
  description: string[]; // one entry per paragraph
};

export type Project = {
  title: string;
  href: string;
  summary: string;
  venue?: string; // e.g. a conference or "Hackathon winner"
  date: string;
};

export const site = {
  name: "Harshith Annabathula",
  description: "Personal website of Harshith Annabathula.",
  subtitle: "University Name '27",

  links: [
    { label: "GitHub", href: "https://github.com/HAnnabathula23" },
    { label: "LinkedIn", href: "https://linkedin.com/in/your-handle" },
    { label: "Instagram", href: "https://instagram.com/your-handle" },
    { label: "X", href: "https://x.com/your-handle" },
    { label: "Resume", href: "/resume.pdf" },
  ] satisfies Link[],

  // Shown as text (spam-resistant) and copied in its real form by the copy button.
  email: { user: "you", domain: "example", tld: "com" },

  now: "Working on something new ;)",

  roles: [
    {
      title: "Software Engineering Intern",
      company: "Company One",
      href: "https://example.com",
      years: "2026",
      description: [
        "One or two sentences on what you built, the scale it ran at, and the result. Lead with the impact.",
      ],
    },
    {
      title: "Research Assistant",
      company: "Some Lab",
      href: "https://example.com",
      years: "2025–2026",
      description: [
        "What the research was about, what you personally did, and what came out of it.",
        "An optional second paragraph for a personal aside or extra context.",
      ],
    },
    {
      title: "Founding Engineer",
      company: "Startup Name",
      href: "https://example.com",
      years: "2025",
      description: [
        "What the company does, what you owned, and the technologies involved.",
      ],
    },
  ] satisfies Role[],

  projects: [
    {
      title: "Project One",
      href: "https://github.com/HAnnabathula23",
      summary: "A one-to-two sentence summary of the project and why it's interesting.",
      venue: "Venue or award",
      date: "Nov 2026",
    },
    {
      title: "Project Two",
      href: "https://github.com/HAnnabathula23",
      summary: "What it does, how it works, and what you learned building it.",
      date: "Aug 2026",
    },
  ] satisfies Project[],
};
