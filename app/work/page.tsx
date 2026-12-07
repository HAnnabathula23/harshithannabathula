import type { Metadata } from "next";
import { site } from "@/content/site";
import { SubPage } from "@/components/SubPage";
import { TextLink } from "@/components/TextLink";

export const metadata: Metadata = { title: `Work — ${site.name}` };

export default function Work() {
  return (
    <SubPage title="Work">
      <div className="mt-10 space-y-8">
        {site.roles.map((role) => (
          <article key={`${role.company}-${role.title}`}>
            <h2 className="font-serif text-lg text-foreground">
              {role.title}, <TextLink href={role.href}>{role.company}</TextLink>
            </h2>
            <p className="mt-1 text-[13px] text-muted">{role.years}</p>
            <div className="mt-2 space-y-2 text-[14px] leading-[1.6] text-muted">
              {role.description.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
      <p className="mt-6 text-[15px] leading-[1.6]">
        <TextLink href="/resume.pdf">View full resume</TextLink>
      </p>
    </SubPage>
  );
}
