import type { Metadata } from "next";
import { site } from "@/content/site";
import { ProjectList } from "@/components/ProjectList";
import { SubPage } from "@/components/SubPage";

export const metadata: Metadata = { title: `Projects — ${site.name}` };

export default function Projects() {
  return (
    <SubPage title="Projects">
      <div className="mt-10">
        <ProjectList projects={site.projects} />
      </div>
    </SubPage>
  );
}
