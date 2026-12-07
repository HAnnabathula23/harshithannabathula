import type { Project } from "@/content/site";
import { TextLink } from "./TextLink";

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="mt-4 list-disc space-y-3 pl-5 text-[15px] leading-[1.6] text-foreground">
      {projects.map((p) => (
        <li key={p.title}>
          <TextLink href={p.href}>{p.title}</TextLink>
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="text-[14px] text-muted">{p.summary}</span>
            <span className="ml-auto flex shrink-0 items-center gap-2">
              {p.venue && (
                <span className="whitespace-nowrap text-[12px] text-muted">{p.venue}</span>
              )}
              <span className="text-[12px] text-muted/60">{p.date}</span>
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
