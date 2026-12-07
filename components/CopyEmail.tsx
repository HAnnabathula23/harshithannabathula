"use client";

import { useState } from "react";
import { linkUnderline } from "./TextLink";

type Props = { user: string; domain: string; tld: string };

export function CopyEmail({ user, domain, tld }: Props) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    const email = `${user}@${domain}.${tld}`;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard API blocked (e.g. some embedded browsers): fall back to a hidden textarea.
      const el = document.createElement("textarea");
      el.value = email;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      const ok = document.execCommand("copy");
      el.remove();
      if (!ok) return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="mt-4 inline-block rounded-md border border-faint/60 bg-surface/40 p-1.5">
      <span className="flex items-center gap-2 text-[14px] leading-[1.6] text-muted">
        <span className="select-all text-foreground">
          {user} (at) {domain} (dot) {tld}
        </span>
        <button
          type="button"
          onClick={copy}
          aria-label="Copy email address"
          className={`cursor-pointer text-[13px] text-muted ${linkUnderline}`}
        >
          {copied ? "copied" : "copy"}
        </button>
      </span>
    </div>
  );
}
