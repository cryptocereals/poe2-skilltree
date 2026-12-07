import { useState } from "react";
import EntityTooltipCard from "./EntityTooltipCard";
import { IMPACT_META, ImpactIcon } from "./PatchNotesIcons";
import type { EntityLinkKind, EntityTooltip, PatchNoteItem, PatchNoteSegment } from "./types";

function EntityLink({
  text,
  href,
  kind,
  tooltip,
  imageUrl,
}: {
  text: string;
  href: string;
  kind: EntityLinkKind;
  tooltip?: EntityTooltip;
  imageUrl?: string;
}) {
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);

  const openTip = (el: HTMLAnchorElement) => {
    setAnchorRect(el.getBoundingClientRect());
  };

  return (
    <a
      className={`pn-entity pn-entity--${kind}`}
      href={href}
      target="_blank"
      rel="noreferrer"
      onMouseEnter={(event) => openTip(event.currentTarget)}
      onMouseLeave={() => setAnchorRect(null)}
      onFocus={(event) => openTip(event.currentTarget)}
      onBlur={() => setAnchorRect(null)}
    >
      <span className="pn-entity__label">{text}</span>
      {anchorRect && (
        <EntityTooltipCard
          text={text}
          kind={kind}
          tooltip={tooltip}
          fallbackImage={imageUrl}
          anchorRect={anchorRect}
        />
      )}
    </a>
  );
}

function renderSegments(
  segments: PatchNoteSegment[],
  subject: string | null,
  entityImages?: Record<string, string>,
  entityTooltips?: Record<string, EntityTooltip>,
) {
  if (!segments || segments.length === 0) return null;

  let subjectHandled = false;
  return segments.map((seg, index) => {
    const prevSeg = index > 0 ? segments[index - 1] : null;
    const noSpaceBefore =
      index === 0
      || /^[.,;:!?)]/.test(seg.text)
      || (prevSeg && /[(["'“‘]$/.test(prevSeg.text));
    const prefix = noSpaceBefore ? "" : " ";

    if (seg.type === "link" && seg.href) {
      const kind: EntityLinkKind = seg.kind ?? "keyword";
      return (
        <span key={index}>
          {prefix}
          <EntityLink
            text={seg.text}
            href={seg.href}
            kind={kind}
            tooltip={entityTooltips?.[seg.href]}
            imageUrl={entityImages?.[seg.href]}
          />
        </span>
      );
    }

    if (seg.type === "new") {
      return (
        <span key={index}>
          {prefix}
          <span className="pn-diff-new">{seg.text}</span>
        </span>
      );
    }

    if (seg.type === "was") {
      return (
        <span key={index}>
          {prefix}
          <span className="pn-diff-was">{seg.text}</span>
        </span>
      );
    }

    if (!subjectHandled && subject && seg.text.startsWith(`${subject}:`)) {
      subjectHandled = true;
      const rest = seg.text.slice(subject.length + 1);
      return (
        <span key={index}>
          {prefix}
          <strong className="pn-subject">{subject}:</strong>
          {rest}
        </span>
      );
    }

    return (
      <span key={index}>
        {prefix}
        {seg.text}
      </span>
    );
  });
}

export default function PatchNoteRow({
  item,
  nested = false,
  entityImages,
  entityTooltips,
}: {
  item: PatchNoteItem;
  nested?: boolean;
  entityImages?: Record<string, string>;
  entityTooltips?: Record<string, EntityTooltip>;
}) {
  const meta = IMPACT_META[item.impact];

  return (
    <li className={`pn-row pn-row--${item.impact}${nested ? " pn-row--nested" : ""}`}>
      <span
        className={`pn-badge pn-badge--${item.impact}`}
        title={meta.description}
        aria-label={meta.shortLabel}
      >
        <ImpactIcon impact={item.impact} />
      </span>
      <div className="pn-row__body">
        <p className="pn-row__text">
          {item.segments.length > 0
            ? renderSegments(item.segments, item.subject, entityImages, entityTooltips)
            : item.text}
        </p>
        {item.children && item.children.length > 0 && (
          <ul className="pn-children">
            {item.children.map((child) => (
              <PatchNoteRow
                key={child.id}
                item={child}
                nested
                entityImages={entityImages}
                entityTooltips={entityTooltips}
              />
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}
