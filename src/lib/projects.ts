import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { cache } from "react";
import { Project, projectsDirectory } from "./types";

function readProject(slug: string): Project | null {
  const fullPath = path.join(projectsDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  // Read markdown file as string
  const fileContents = fs.readFileSync(fullPath, "utf8");

  // Use gray-matter to parse the project metadata section
  const matterResult = matter(fileContents);

  // Combine the data with the slug and raw markdown content
  return {
    slug,
    title: matterResult.data.title,
    timestamp: matterResult.data.timestamp,
    tags: matterResult.data.tags || [],
    imageUrl: matterResult.data.imageUrl || undefined,
    featured: matterResult.data.featured || false,
    badge: matterResult.data.badge || undefined,
    summary: matterResult.data.summary,
    content: matterResult.content,
  } as Project;
}

export const getAllProjectSlugs = cache((): string[] => {
  const fileNames = fs.readdirSync(projectsDirectory);
  return fileNames
    .filter((name) => name.endsWith(".md"))
    .map((fileName) => fileName.replace(/\.md$/, ""));
});

export const getProjects = cache((): Project[] => {
  const allProjects = getAllProjectSlugs()
    .map(readProject)
    // Empty-title stubs are drafts: keep them off the site
    .filter((project): project is Project => !!project?.title);

  // Sort projects by featured first, then by timestamp (newest first)
  return allProjects.sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return a.timestamp < b.timestamp ? 1 : -1;
  });
});

export const getProject = cache((slug: string): Project | null => {
  try {
    return readProject(slug);
  } catch (error) {
    console.error(`Error reading project ${slug}:`, error);
    return null;
  }
});
