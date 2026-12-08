import { useState } from "react";
import EntityTooltipCard from "../patchNotes/EntityTooltipCard";
import type { BuildEntityInfo } from "./types";

export interface EntityMatcher {
  regex: RegExp | null;
  byLower: Map<string, { label: string; info: BuildEntityInfo }>;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function createEntityMatcher(entities?: Record<string, BuildEntityInfo>): EntityMatcher {
  const byLower = new Map<string, { label: string; info: BuildEntityInfo }>();
  if (!entities) return { regex: null, byLower };

  const names = Object.keys(entities).sort((a, b) => b.length - a.length);
  for (const name of names) {
    byLower.set(name.toLowerCase(), { label: name, info: entities[name] });
  }
  if (names.length === 0) return { regex: null, byLower };

  const pattern = names.map(escapeRegExp).join("|");
  return {
    regex: new RegExp(`(?<![A-Za-z0-9'])(${pattern})(?![A-Za-z0-9'])`, "gi"),
    byLower,
  };
}

function HoverEntityLink({
  text,
  info,
  className,
}: {
  text: string;
  info: BuildEntityInfo;
  className: string;
}) {
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);

  return (
    <a
      className={className}
      href={info.href}
      target="_blank"
      rel="noreferrer"
      onMouseEnter={(event) => setAnchorRect(event.currentTarget.getBoundingClientRect())}
      onMouseLeave={() => setAnchorRect(null)}
      onFocus={(event) => setAnchorRect(event.currentTarget.getBoundingClientRect())}
      onBlur={() => setAnchorRect(null)}
    >
      <span>{text}</span>
      {anchorRect && (
        <EntityTooltipCard
          text={text}
          kind={info.kind}
          tooltip={info.tooltip}
          fallbackImage={info.image}
          anchorRect={anchorRect}
        />
      )}
    </a>
  );
}

export function BuildEntityPill({
  label,
  matcher,
}: {
  label: string;
  matcher: EntityMatcher;
}) {
  const entry = matcher.byLower.get(label.toLowerCase());
  if (!entry) {
    return <span className="bd-skill-tag">{label}</span>;
  }
  return (
    <HoverEntityLink
      text={label}
      info={entry.info}
      className={`bd-skill-tag bd-skill-tag--linked pn-entity--${entry.info.kind}`}
    />
  );
}

export function BuildLinkedText({
  text,
  matcher,
}: {
  text: string;
  matcher: EntityMatcher;
}) {
  if (!matcher.regex) return <>{text}</>;

  const parts: Array<string | JSX.Element> = [];
  const regex = new RegExp(matcher.regex.source, matcher.regex.flags);
  let cursor = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > cursor) {
      parts.push(text.slice(cursor, match.index));
    }
    const matched = match[0];
    const entry = matcher.byLower.get(matched.toLowerCase());
    if (entry) {
      parts.push(
        <HoverEntityLink
          key={key++}
          text={matched}
          info={entry.info}
          className={`pn-entity pn-entity--${entry.info.kind}`}
        />,
      );
    } else {
      parts.push(matched);
    }
    cursor = match.index + matched.length;
  }

  if (cursor < text.length) {
    parts.push(text.slice(cursor));
  }

  return <>{parts}</>;
}
