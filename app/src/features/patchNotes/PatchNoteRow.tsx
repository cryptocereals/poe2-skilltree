import { IMPACT_META, ImpactIcon } from "./PatchNotesIcons";
import type { PatchNoteItem, PatchNoteSegment } from "./types";

function renderSegments(segments: PatchNoteSegment[], subject: string | null) {
  if (!segments || segments.length === 0) return null;

  let subjectHandled = false;
  return segments.map((seg, index) => {
    const prefix = index > 0 && !/^[.,;:!?)]/.test(seg.text) ? " " : "";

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
}: {
  item: PatchNoteItem;
  nested?: boolean;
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
          {item.segments.length > 0 ? renderSegments(item.segments, item.subject) : item.text}
        </p>
        {item.children && item.children.length > 0 && (
          <ul className="pn-children">
            {item.children.map((child) => (
              <PatchNoteRow key={child.id} item={child} nested />
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}
