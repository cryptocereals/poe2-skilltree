import { useState } from "react";
import { ChevronIcon, ExternalLinkIcon, ImpactIcon } from "../patchNotes/PatchNotesIcons";
import { BuildEntityPill, BuildLinkedText, type EntityMatcher } from "./BuildEntityText";
import { VERDICT_META, VerdictIcon } from "./BuildsIcons";
import type { Poe2BuildEntry } from "./types";

export default function BuildCard({
  build,
  entityMatcher,
}: {
  build: Poe2BuildEntry;
  entityMatcher: EntityMatcher;
}) {
  const [expanded, setExpanded] = useState(false);
  const verdictMeta = VERDICT_META[build.verdict];

  return (
    <article className={`bd-card bd-card--${build.verdict}`}>
      <div className="bd-card__head">
        <div className="bd-card__badges">
          <span
            className={`bd-verdict bd-verdict--${build.verdict}`}
            title={verdictMeta.description}
          >
            <VerdictIcon verdict={build.verdict} />
            <span>{verdictMeta.label}</span>
          </span>
          <span className={`bd-patch bd-patch--${build.era === "1.0" ? "new" : "legacy"}`}>
            v{build.patch}
          </span>
          <span className="bd-class-pill">
            {build.ascendancy === build.className
              ? build.className
              : `${build.className} · ${build.ascendancy}`}
          </span>
          <span className="bd-role-pill">{build.role}</span>
        </div>

        {build.url ? (
          <a
            className="bd-link"
            href={build.url}
            target="_blank"
            rel="noreferrer"
            title="Open build guide on Mobalytics"
          >
            <span>Guide</span>
            <ExternalLinkIcon />
          </a>
        ) : (
          <span className="bd-origin-badge">1.0 Original</span>
        )}
      </div>

      <h2 className="bd-card__title">
        {build.url ? (
          <a href={build.url} target="_blank" rel="noreferrer">
            {build.title}
          </a>
        ) : (
          <span>{build.title}</span>
        )}
      </h2>

      <p className="bd-card__meta">
        By <strong>{build.author}</strong> · Updated {build.updated}
        {build.favorites ? ` · ★ ${build.favorites}` : ""}
      </p>

      <p className="bd-card__reason">
        <BuildLinkedText text={build.verdictReason} matcher={entityMatcher} />
      </p>

      {build.improvements && build.improvements.length > 0 && (
        <div className="bd-improvements">
          <span className="bd-improvements__label">
            {build.era === "theorycraft" ? "Core 1.0.0 Synergies & Gear" : "1.0.0 Upgrade Ideas"}
          </span>
          <ul className="bd-improvements__list">
            {build.improvements.map((tip, idx) => (
              <li key={idx}>
                <BuildLinkedText text={tip} matcher={entityMatcher} />
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="bd-skills">
        {build.skills.map((skill) => (
          <BuildEntityPill key={skill} label={skill} matcher={entityMatcher} />
        ))}
      </div>

      {build.patchImpacts.length > 0 && (
        <div className="bd-impacts-wrap">
          <button
            type="button"
            className="bd-impacts-toggle"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
          >
            <ChevronIcon open={expanded} />
            <span>1.0.0 Changelog Impact ({build.patchImpacts.length})</span>
          </button>

          {expanded && (
            <ul className="bd-impacts-list">
              {build.patchImpacts.map((note) => (
                <li key={note.id} className={`bd-impact bd-impact--${note.impact}`}>
                  <span className={`bd-impact__icon bd-impact__icon--${note.impact}`}>
                    <ImpactIcon impact={note.impact} />
                  </span>
                  <div className="bd-impact__body">
                    <span className="bd-impact__cat">{note.category}</span>
                    <p>
                      <BuildLinkedText text={note.text} matcher={entityMatcher} />
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </article>
  );
}
