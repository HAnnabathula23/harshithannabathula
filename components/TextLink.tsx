import Link from "next/link";
import type { ComponentProps } from "react";

// The site's one link style: blue text with a faint underline that darkens on hover.
export const linkUnderline =
  "underline underline-offset-[3px] decoration-[1.5px] decoration-faint hover:decoration-current transition-colors";

type Props = ComponentProps<typeof Link> & { muted?: boolean };

export function TextLink({ href, muted, className = "", ...rest }: Props) {
  const color = muted ? "text-muted" : "text-accent";
  const external = typeof href === "string" && /^https?:/.test(href);
  return (
    <Link
      href={href}
      className={`${color} ${linkUnderline} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    />
  );
}
