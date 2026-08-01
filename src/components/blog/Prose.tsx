import type { ReactNode } from "react";

/** Renders **bold** inside a line. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((chunk, i) =>
    chunk.startsWith("**") && chunk.endsWith("**") ? (
      <strong key={i} className="font-bold text-[color:var(--ink0)]">
        {chunk.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{chunk}</span>
    ),
  );
}

type Block =
  | { type: "h2"; text: string }
  | { type: "quote"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

function parse(body: string): Block[] {
  const blocks: Block[] = [];
  for (const raw of body.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("## ")) blocks.push({ type: "h2", text: line.slice(3) });
    else if (line.startsWith("> ")) blocks.push({ type: "quote", text: line.slice(2) });
    else if (line.startsWith("- ")) {
      const last = blocks[blocks.length - 1];
      if (last && last.type === "ul") last.items.push(line.slice(2));
      else blocks.push({ type: "ul", items: [line.slice(2)] });
    } else blocks.push({ type: "p", text: line });
  }
  return blocks;
}

export function Prose({ body }: { body: string }) {
  const blocks = parse(body);
  return (
    <div className="text-[18px] leading-[1.75] text-[color:var(--ink0)]/85">
      {blocks.map((b, i) => {
        if (b.type === "h2")
          return (
            <h2
              key={i}
              className="mt-12 mb-4 font-condensed text-[30px] font-bold uppercase leading-[1.05] tracking-tight text-[color:var(--ink0)] sm:text-[36px]"
            >
              {b.text}
            </h2>
          );
        if (b.type === "quote")
          return (
            <blockquote
              key={i}
              className="hard-card my-10 bg-[color:var(--pop-sun)] p-6 font-condensed text-[22px] font-bold uppercase leading-tight tracking-tight text-[color:var(--ink0)] sm:text-[26px]"
            >
              {b.text}
            </blockquote>
          );
        if (b.type === "ul")
          return (
            <ul key={i} className="my-6 space-y-3">
              {b.items.map((it, j) => (
                <li key={j} className="flex gap-3">
                  <span
                    aria-hidden
                    className="mt-[11px] h-[9px] w-[9px] shrink-0 rounded-full border-2 border-[color:var(--ink0)] bg-[color:var(--pop-lime)]"
                  />
                  <span>{inline(it)}</span>
                </li>
              ))}
            </ul>
          );
        return (
          <p key={i} className="my-5">
            {inline(b.text)}
          </p>
        );
      })}
    </div>
  );
}
