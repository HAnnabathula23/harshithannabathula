import Link from "next/link";
import { getProjects } from "@/lib/projects";
import { mutedLinkClass } from "@/lib/utils";
import Footer from "@/app/components/Footer";
import ProjectList from "@/app/components/projects/ProjectList";

export const metadata = {
  title: "Projects — Harshith Annabathula",
  description: "Projects by Harshith Annabathula",
};

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <main className="animate-fade mx-auto w-full max-w-2xl px-6 pt-14 md:pt-20 pb-16">
      <Link href="/" className={`text-[13px] ${mutedLinkClass}`}>
        ← Home
      </Link>

      <h1 className="font-serif text-4xl font-normal text-foreground mt-8">
        Projects
      </h1>

      <div className="mt-10">
        <ProjectList projects={projects} />
      </div>

      <Footer />
    </main>
  );
}
