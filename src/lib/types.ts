import path from "path";

export interface Project {
  slug: string;
  title: string;
  timestamp: string;
  tags: string[];
  imageUrl?: string; // Optional: hero image shown at the top of the project page
  featured?: boolean; // Optional: if true, pushed to the top of lists
  badge?: string; // Optional: short label shown next to the date (e.g. venue, award)
  summary: string;
  content: string;
}

export interface WorkExperience {
  slug: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  companyUrl: string;
  skills: string[];
  content: string;
}

export const projectsDirectory = path.join(process.cwd(), "content/projects");

export const workDirectory = path.join(process.cwd(), "content/work");
