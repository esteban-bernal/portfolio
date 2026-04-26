import { Fragment, type ReactNode } from "react";

/**
 * Parser de markdown ligero — Server Component, sin deps externas.
 *
 * Soporta:
 *   - `## H2`  → título de sección Fraunces
 *   - `### H3` → subtítulo Fraunces más pequeño
 *   - `- item` (líneas consecutivas) → lista con bullets dashed
 *   - Párrafos normales con inline: **bold**, *italic*, `code`, [text](url)
 *
 * No es Markdown completo; cubre solo lo que usan los .mdx del portfolio.
 * Cuando se instale `next-mdx-remote` y queramos los componentes <Quote>
 * y <Metrics>, este componente se sustituye por <MDXRemote ... components={{...}} />.
 */
export function MarkdownBody({ content }: { content: string }) {
  const blocks = splitBlocks(content);

  return (
    <div className="flex flex-col gap-10">
      {blocks.map((block, i) => (
        <Fragment key={i}>{renderBlock(block)}</Fragment>
      ))}
    </div>
  );
}

type Block =
  | { kind: "h2"; text: string }
  | { kind: "h3"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "p"; text: string };

function splitBlocks(raw: string): Block[] {
  // Normaliza saltos y separa por dobles saltos en bloques
  const text = raw.replace(/\r\n/g, "\n").trim();
  const chunks = text.split(/\n{2,}/);

  const blocks: Block[] = [];
  for (const chunk of chunks) {
    const c = chunk.trim();
    if (!c) continue;
    if (c.startsWith("## ")) blocks.push({ kind: "h2", text: c.slice(3) });
    else if (c.startsWith("### ")) blocks.push({ kind: "h3", text: c.slice(4) });
    else if (/^- /.test(c)) {
      const items = c
        .split(/\n(?=- )/)
        .map((line) => line.replace(/^- /, "").trim())
        .filter(Boolean);
      blocks.push({ kind: "ul", items });
    } else {
      blocks.push({ kind: "p", text: c });
    }
  }
  return blocks;
}

function renderBlock(block: Block): ReactNode {
  switch (block.kind) {
    case "h2":
      return (
        <h2 className="font-display text-[clamp(1.75rem,3.4vw,2.5rem)] font-light leading-[1.1] tracking-[-0.02em] text-text">
          {renderInline(block.text)}
        </h2>
      );
    case "h3":
      return (
        <h3 className="font-display text-2xl font-light leading-tight text-text-soft">
          {renderInline(block.text)}
        </h3>
      );
    case "ul":
      return (
        <ul className="flex flex-col gap-3 border-l border-border pl-6">
          {block.items.map((it, i) => (
            <li key={i} className="text-[17px] leading-[1.7] text-text-soft">
              {renderInline(it)}
            </li>
          ))}
        </ul>
      );
    case "p":
    default:
      return (
        <p className="max-w-[68ch] text-[17px] leading-[1.7] text-text-soft">
          {renderInline(block.text)}
        </p>
      );
  }
}

/**
 * Inline parser simple: bold (**), italic (*), inline code (`), links [t](u).
 * Procesa las marcas en orden y devuelve un array de ReactNodes.
 */
function renderInline(text: string): ReactNode[] {
  // Tokens: orden importa — links primero, luego bold, italic y code.
  const tokens: ReactNode[] = [];
  let cursor = 0;
  const re =
    /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`/g;

  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = re.exec(text)) !== null) {
    if (match.index > cursor) {
      tokens.push(text.slice(cursor, match.index));
    }
    if (match[1] !== undefined && match[2] !== undefined) {
      tokens.push(
        <a
          key={`l${key++}`}
          href={match[2]}
          className="underline decoration-border underline-offset-4 transition-colors hover:decoration-text"
        >
          {match[1]}
        </a>,
      );
    } else if (match[3] !== undefined) {
      tokens.push(
        <strong key={`b${key++}`} className="font-normal text-text">
          {match[3]}
        </strong>,
      );
    } else if (match[4] !== undefined) {
      tokens.push(
        <em key={`i${key++}`} className="italic">
          {match[4]}
        </em>,
      );
    } else if (match[5] !== undefined) {
      tokens.push(
        <code
          key={`c${key++}`}
          className="rounded-md border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-[0.85em] text-text"
        >
          {match[5]}
        </code>,
      );
    }
    cursor = match.index + match[0].length;
  }
  if (cursor < text.length) tokens.push(text.slice(cursor));
  return tokens;
}
