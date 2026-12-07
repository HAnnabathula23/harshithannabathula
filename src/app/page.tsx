import Link from "next/link";
import { getProjects } from "@/lib/projects";
import { linkClass } from "@/lib/utils";
import Footer from "@/app/components/Footer";
import CopyEmail from "@/app/components/home/CopyEmail";
import ProjectList from "@/app/components/projects/ProjectList";

export default function Home() {
  const featuredProjects = getProjects().slice(0, 3);

  return (
    <main className="animate-fade mx-auto w-full max-w-2xl px-6 pt-14 md:pt-20 pb-16">
      {/* Wordmark + tagline */}
      <header>
        <h1 className="font-serif text-4xl font-normal text-foreground">
          Harshith Annabathula
        </h1>
        <p className="mt-3 text-[15px] leading-[1.6] text-foreground">
          Panther Creek High School 28&apos;
        </p>
        <p className="mt-4 text-[14px] leading-[1.6] text-muted">
          <a
            href="https://github.com/HAnnabathula23"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            GitHub
          </a>
          {" · "}
          <a
            href="https://linkedin.com/in/harshithannabathula"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            LinkedIn
          </a>
          {" · "}
          <a
            href="https://instagram.com/your-handle"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Instagram
          </a>
          {" · "}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Resume
          </a>
        </p>
      </header>

      {/* About */}
      <section className="mt-8">
        <div className="space-y-4 text-[15px] leading-[1.6] text-foreground">
          <p>
            I&apos;m a{" "}
            <strong className="font-medium">high school student</strong>{" "}
            interested in VSLI, computer architecture, and RTL. I study{" "}
            <strong className="font-medium">your major</strong> at{" "}
            <strong className="font-medium">your university</strong>, where I
            work on a project or two with{" "}
            <a
              href="https://example.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`font-medium ${linkClass}`}
            >
              a professor or lab
            </a>
            .
          </p>
          <p>
            Previously, I worked on something meaningful at{" "}
            <a
              href="https://example.com"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              a company
            </a>
            , and built a thing at{" "}
            <a
              href="https://example.com"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              another place
            </a>
            .
          </p>
          <p>
            In my spare time, I&apos;m usually doing a few hobbies you enjoy.
          </p>
        </div>
        <p className="mt-4 text-[15px] leading-[1.6] text-accent">
          <strong className="font-medium text-foreground">
            I love meeting new people.
          </strong>{" "}
          Feel free to reach out if you have questions or just want to chat :)
        </p>
        <div className="mt-4 inline-block rounded-md border border-faint/60 bg-surface/40 px-1.5 py-1.5">
          <CopyEmail />
        </div>
      </section>

      {/* Work */}
      <section className="mt-10">
        <h2 className="font-serif text-xl font-normal text-foreground">Work</h2>
        <p className="mt-4 text-[15px] leading-[1.6] text-foreground">
          Working on something new ;)
        </p>
        <p className="mt-4 text-[15px] leading-[1.6]">
          <Link href="/work" className={linkClass}>
            Previous work →
          </Link>
        </p>
      </section>

      {/* Projects */}
      <section className="mt-10">
        <h2 className="font-serif text-xl font-normal text-foreground">
          Projects
        </h2>
        <ProjectList projects={featuredProjects} />
        <p className="mt-4 text-[15px] leading-[1.6]">
          <Link href="/projects" className={linkClass}>
            All projects →
          </Link>
        </p>
      </section>

      <Footer />
    </main>
  );
}
