import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { TextLink } from "./TextLink";

// Shared shell for inner pages: "← Home", a big serif title, the content, then the footer.
export function SubPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <TextLink href="/" muted className="text-[13px]">
        ← Home
      </TextLink>
      <h1 className="mt-8 font-serif text-4xl font-normal text-foreground">{title}</h1>
      {children}
      <Footer />
    </>
  );
}
