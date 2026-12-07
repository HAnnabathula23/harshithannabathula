import { site } from "@/content/site";
import { TextLink } from "./TextLink";

export function Footer() {
  return (
    <footer className="mt-12 border-t border-faint pt-6 pb-2">
      <p className="text-[13px] text-muted">
        Made with &lt;3 by {site.name} with Next.js. View the source code on{" "}
        <TextLink href="https://github.com/HAnnabathula23/harshithannabathula" muted>
          GitHub
        </TextLink>
        .
      </p>
    </footer>
  );
}
