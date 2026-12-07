import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getAllProjectSlugs, getProject } from "@/lib/projects";
import { estimateReadTime, formatDate, mutedLinkClass } from "@/lib/utils";
import MarkdownContent from "@/app/components/projects/MarkdownContent";
import Footer from "@/app/components/Footer";

// Every project page is prerendered by generateStaticParams below; only an
// unknown slug renders at request time (to show the 404), so it may block.
export const instant = false;

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="animate-fade mx-auto w-full max-w-2xl px-6 pt-14 md:pt-20 pb-16">
      <Link href="/projects" className={`text-[13px] ${mutedLinkClass}`}>
        ← Projects
      </Link>

      <h1 className="font-serif text-3xl md:text-4xl text-foreground mt-8">
        {project.title}
      </h1>
      <p className="mt-4 text-[13px] text-muted">
        {formatDate(project.timestamp)} ·{" "}
        {estimateReadTime(project.content)} min read
      </p>
      <p className="mt-4 text-[15px] leading-[1.6] text-muted">
        {project.summary}
      </p>

      {project.imageUrl && (
        <Image
          src={project.imageUrl}
          alt={project.title}
          width={800}
          height={400}
          className="mt-8 w-full h-auto object-contain rounded-sm"
        />
      )}

      <div className="mt-8">
        <MarkdownContent content={project.content} />
      </div>

      <Footer />
    </main>
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} — Harshith Annabathula`,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      ...(project.imageUrl ? { images: [project.imageUrl] } : {}),
    },
  };
}

// Generate a static page for every project at build time
export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}
