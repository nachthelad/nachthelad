import type { PortfolioEntry } from "@/lib/notion";
import { EntryAvatar } from "./entry-avatar";
import type { PointerEvent } from "react";

function followPointer(event: PointerEvent<HTMLLIElement>) {
  if (event.pointerType === "touch") return;
  const art = event.currentTarget.querySelector<SVGSVGElement>(".bot-art");
  if (!art) return;
  const bounds = art.getBoundingClientRect();
  const x = event.clientX - bounds.left - bounds.width / 2;
  const y = event.clientY - bounds.top - bounds.height / 2;
  const distance = Math.max(200, Math.hypot(x, y));
  art.style.setProperty("--look-x", String(x / distance));
  art.style.setProperty("--look-y", String(y / distance));
}

export function PortfolioListItem({
  entry,
}: {
  entry: PortfolioEntry;
}) {
  const { name, description, link } = entry;

  return (
    <li
      className="flex items-start gap-3 py-4"
      onPointerMove={entry.type === "Bot" ? followPointer : undefined}
    >
      <EntryAvatar entry={entry} />
      <div className="min-w-0 flex-1">
        <h2 className="break-words font-semibold">
          {link ? (
            <a href={link} target="_blank" rel="noopener noreferrer" className="rounded-sm hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring">
              {name}
            </a>
          ) : name}
        </h2>
        <p className="mt-0.5 text-sm leading-snug text-muted-foreground">
          {description}
        </p>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir ${name}`}
            className="mt-3 inline-flex min-h-9 items-center rounded-full border border-border px-4 text-sm font-medium hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
          >
            Abrir
          </a>
        )}
      </div>
    </li>
  );
}
