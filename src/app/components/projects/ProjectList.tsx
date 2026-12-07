import Link from "next/link";
import { Project } from "@/lib/types";
import { formatDate, linkClass } from "@/lib/utils";

interface ProjectListProps {
  projects: Project[];
}

const ProjectList = ({ projects }: ProjectListProps) => {
  return (
    <ul className="mt-4 list-disc pl-5 space-y-3 text-[15px] leading-[1.6] text-foreground">
      {projects.map((project) => (
        <li key={project.slug}>
          <Link href={`/projects/${project.slug}`} className={linkClass}>
            {project.title}
          </Link>
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="text-[14px] text-muted">{project.summary}</span>
            <span className="ml-auto flex shrink-0 items-center gap-2">
              {project.badge && (
                <span className="whitespace-nowrap text-[12px] text-muted">
                  {project.badge}
                </span>
              )}
              <span className="text-[12px] text-muted/60">
                {formatDate(project.timestamp)}
              </span>
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ProjectList;
