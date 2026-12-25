import type { ReactNode } from "react";

/**
 * Small, safe Markdown-ish renderer for blog bodies stored in Supabase.
 * Supports `# H2`, `## H3`, `- list items`, and blank-line-separated
 * paragraphs. Everything is rendered as React text (no raw HTML).
 */
function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={`${keyPrefix}-${index}`}>{part.slice(2, -2)}</strong>;
    }
    return <span key={`${keyPrefix}-${index}`}>{part}</span>;
  });
}

export function BlogBody({ body }: { body: string }) {
  const blocks = body
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        if (block.startsWith("# ")) {
          return (
            <h2
              key={index}
              className="display pt-4 text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.08] text-ink"
            >
              {renderInline(block.slice(2), `h-${index}`)}
            </h2>
          );
        }
        if (block.startsWith("## ")) {
          return (
            <h3
              key={index}
              className="pt-2 text-[1.35rem] font-bold tracking-[-0.025em] text-ink"
            >
              {renderInline(block.slice(3), `h3-${index}`)}
            </h3>
          );
        }
        const lines = block.split("\n").map((line) => line.trim());
        if (lines.every((line) => line.startsWith("- "))) {
          return (
            <ul key={index} className="space-y-3">
              {lines.map((line, lineIndex) => (
                <li
                  key={lineIndex}
                  className="flex items-start gap-3 text-[1.0125rem] leading-[1.78] text-muted"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent-strong"
                  />
                  <span>{renderInline(line.slice(2), `li-${index}-${lineIndex}`)}</span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p
            key={index}
            className="text-[1.0625rem] leading-[1.85] text-muted sm:text-[1.1rem]"
          >
            {renderInline(lines.join(" "), `p-${index}`)}
          </p>
        );
      })}
    </div>
  );
}
