import ReactMarkdown from "react-markdown";
import Image from "next/image";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";
import "highlight.js/styles/github-dark.css";
import "katex/dist/katex.min.css";
import { linkClass } from "@/lib/utils";

interface MarkdownContentProps {
  content: string;
}

export default function MarkdownContent({ content }: MarkdownContentProps) {
  return (
    <div className="max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex, rehypeHighlight]}
        components={{
          // Headings — serif, normal weight
          h1: ({ children }) => (
            <h1 className="font-serif text-xl font-normal text-foreground mt-10 mb-3 first:mt-0">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="font-serif text-xl font-normal text-foreground mt-10 mb-3 first:mt-0">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="font-serif text-lg font-normal text-foreground mt-8 mb-2">
              {children}
            </h3>
          ),
          h4: ({ children }) => (
            <h4 className="font-serif text-base font-normal text-foreground mt-8 mb-2">
              {children}
            </h4>
          ),

          // Paragraphs
          // Use a div wrapper to avoid invalid nesting when custom renderers
          // return block elements (e.g. image wrappers) inside paragraphs.
          p: ({ children }) => (
            <div className="text-[15px] leading-[1.6] text-foreground mb-5">
              {children}
            </div>
          ),

          // Lists
          ul: ({ children }) => (
            <ul className="list-disc pl-5 mb-5 space-y-1.5 text-foreground">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal pl-5 mb-5 space-y-1.5 text-foreground">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="text-[15px] leading-[1.6]">{children}</li>
          ),

          // Links
          a: ({ href, children }) => (
            <a
              href={href}
              className={linkClass}
              target="_blank"
              rel="noopener noreferrer"
            >
              {children}
            </a>
          ),

          // Emphasis
          strong: ({ children }) => (
            <strong className="font-semibold text-foreground">
              {children}
            </strong>
          ),
          em: ({ children }) => <em className="italic">{children}</em>,

          // Code
          code: ({ className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || "");
            return match ? (
              <pre className="bg-surface border border-faint rounded-sm p-4 overflow-x-auto mb-5">
                <code className={className} {...props}>
                  {children}
                </code>
              </pre>
            ) : (
              <code
                className="bg-surface px-1.5 py-0.5 rounded text-[13px] font-mono"
                {...props}
              >
                {children}
              </code>
            );
          },

          // Blockquotes — quiet, no bg
          blockquote: ({ children }) => (
            <blockquote className="border-l-2 border-faint pl-4 my-6 italic text-muted">
              {children}
            </blockquote>
          ),

          // Horizontal rule
          hr: () => <hr className="border-faint my-8" />,

          // Images — served through next/image, with the alt text as a caption
          img: ({ src, alt }) => (
            <span className="block my-8">
              <Image
                src={(src as string) || ""}
                alt={alt || "Project image"}
                width={1600}
                height={900}
                sizes="(max-width: 768px) 100vw, 672px"
                className="rounded-sm w-full h-auto"
              />
              {alt && (
                <span className="block text-center text-muted text-[13px] mt-2 italic">
                  {alt}
                </span>
              )}
            </span>
          ),

          // Tables — minimal, header bottom border only
          table: ({ children }) => (
            <div className="overflow-x-auto my-6">
              <table className="min-w-full border-collapse">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th className="py-2 pr-4 text-left font-semibold text-foreground border-b border-faint">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="py-2 pr-4 text-[15px] leading-[1.6] text-foreground">
              {children}
            </td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
