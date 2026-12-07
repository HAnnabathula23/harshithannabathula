import { site } from "@/content/site";
import { CopyEmail } from "@/components/CopyEmail";
import { Footer } from "@/components/Footer";
import { ProjectList } from "@/components/ProjectList";
import { TextLink } from "@/components/TextLink";

const body = "text-[15px] leading-[1.6] text-foreground";

export default function Home() {
  return (
    <>
      <header>
        <h1 className="font-serif text-4xl font-normal text-foreground">{site.name}</h1>
        <p className={`mt-3 ${body}`}>{site.subtitle}</p>
        <p className="mt-4 text-[14px] leading-[1.6] text-muted">
          {site.links.map((link, i) => (
            <span key={link.label}>
              {i > 0 && " · "}
              <TextLink href={link.href}>{link.label}</TextLink>
            </span>
          ))}
        </p>
      </header>

      {/* About: placeholder copy. Use <strong className="font-medium"> for emphasis
          and <TextLink> for inline links, like the examples below. */}
      <section className="mt-8">
        <div className={`space-y-4 ${body}`}>
          <p>
            I&apos;m a <strong className="font-medium">student and engineer</strong> interested in
            the things you care about most. I study{" "}
            <strong className="font-medium">your major</strong> at{" "}
            <strong className="font-medium">your university</strong>, where I work on a project
            or two with <TextLink href="https://example.com">a professor or lab</TextLink>.
          </p>
          <p>
            Previously, I worked on something meaningful at{" "}
            <TextLink href="https://example.com">a company</TextLink>, and built a thing at{" "}
            <TextLink href="https://example.com">another place</TextLink>.
          </p>
          <p>In my spare time, I&apos;m usually doing a few hobbies you enjoy.</p>
        </div>
        <p className="mt-4 text-[15px] leading-[1.6] text-accent">
          <strong className="font-medium text-foreground">I love meeting new people.</strong>{" "}
          Feel free to reach out if you have questions or just want to chat :)
        </p>
        <CopyEmail {...site.email} />
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-normal text-foreground">Work</h2>
        <p className={`mt-4 ${body}`}>{site.now}</p>
        <p className="mt-4 text-[15px] leading-[1.6]">
          <TextLink href="/work">Previous work →</TextLink>
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-normal text-foreground">Projects</h2>
        <ProjectList projects={site.projects.slice(0, 3)} />
        <p className="mt-4 text-[15px] leading-[1.6]">
          <TextLink href="/projects">All projects →</TextLink>
        </p>
      </section>

      <Footer />
    </>
  );
}
