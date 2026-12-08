import { useState } from "react";
import { ChevronIcon, ExternalLinkIcon, ImpactIcon } from "../patchNotes/PatchNotesIcons";
import { BuildEntityPill, BuildLinkedText, type EntityMatcher } from "./BuildEntityText";
import { BossingIcon, EngineIcon, MappingIcon, VERDICT_META, VerdictIcon } from "./BuildsIcons";
import type { Poe2BuildEntry } from "./types";

export default function BuildCard({
  build,
  entityMatcher,
}: {
  build: Poe2BuildEntry;
  entityMatcher: EntityMatcher;
}) {
  const [open, setOpen] = useState(false);
  const [impactsOpen, setImpactsOpen] = useState(false);
  const verdictMeta = VERDICT_META[build.verdict];

  const handleCardToggle = () => {
    setOpen((prev) => !prev);
  };

  return (
    <article className={`bd-card bd-card--${build.verdict}${open ? " bd-card--open" : ""}`}>
      <div className="bd-card__head">
        <div className="bd-card__badges">
          <span
            className={`bd-verdict bd-verdict--${build.verdict}`}
            title={verdictMeta.description}
          >
            <VerdictIcon verdict={build.verdict} />
            <span>{verdictMeta.shortLabel}</span>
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

        <div className="bd-card__actions">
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
          <button
            type="button"
            className="bd-expand-btn"
            aria-expanded={open}
            aria-label={open ? "Collapse build details" : "Expand build details"}
            onClick={handleCardToggle}
          >
            <span>{open ? "Less" : "Details"}</span>
            <ChevronIcon open={open} />
          </button>
        </div>
      </div>

      <button
        type="button"
        className="bd-card__summary-trigger"
        aria-expanded={open}
        onClick={handleCardToggle}
      >
        <div className="bd-card__title-row">
          <h2 className="bd-card__title">{build.title}</h2>
          <span className="bd-card__meta">
            <strong>{build.author}</strong> · {build.updated}
            {build.favorites ? ` · ★ ${build.favorites}` : ""}
          </span>
        </div>
        {!open && <p className="bd-card__teaser">{build.verdictReason}</p>}
      </button>

      <div className="bd-skills">
        {build.skills.map((skill) => (
          <BuildEntityPill key={skill} label={skill} matcher={entityMatcher} />
        ))}
      </div>

      {open && (
        <div className="bd-card__details">
          <p className="bd-card__reason">
            <BuildLinkedText text={build.verdictReason} matcher={entityMatcher} />
          </p>

          {build.engineLoop && (
            <div className="bd-engine">
              <span className="bd-engine__label">
                <EngineIcon />
                <span>1.0 Mechanical Engine</span>
              </span>
              <p className="bd-engine__text">
                <BuildLinkedText text={build.engineLoop} matcher={entityMatcher} />
              </p>
            </div>
          )}

          {(build.mappingPlaystyle || build.bossingPlaystyle) && (
            <div className="bd-playstyle">
              {build.mappingPlaystyle && (
                <div className="bd-playstyle__box bd-playstyle__box--mapping">
                  <span className="bd-playstyle__label">
                    <MappingIcon />
                    <span>Mapping</span>
                  </span>
                  <p>
                    <BuildLinkedText text={build.mappingPlaystyle} matcher={entityMatcher} />
                  </p>
                </div>
              )}
              {build.bossingPlaystyle && (
                <div className="bd-playstyle__box bd-playstyle__box--bossing">
                  <span className="bd-playstyle__label">
                    <BossingIcon />
                    <span>Bossing</span>
                  </span>
                  <p>
                    <BuildLinkedText text={build.bossingPlaystyle} matcher={entityMatcher} />
                  </p>
                </div>
              )}
            </div>
          )}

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

          {build.patchImpacts.length > 0 && (
            <div className="bd-impacts-wrap">
              <button
                type="button"
                className="bd-impacts-toggle"
                aria-expanded={impactsOpen}
                onClick={() => setImpactsOpen((prev) => !prev)}
              >
                <ChevronIcon open={impactsOpen} />
                <span>1.0.0 Changelog Impact ({build.patchImpacts.length})</span>
              </button>

              {impactsOpen && (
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
        </div>
      )}
    </article>
  );
}
