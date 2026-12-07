import { useState } from "react";
import type { EntityLinkKind, EntityTooltip } from "./types";

function renderPropertyLine(line: string) {
  const colonIdx = line.indexOf(":");
  if (colonIdx <= 0 || colonIdx > 32) {
    return <div className="pn-tip__prop">{line}</div>;
  }
  const label = line.slice(0, colonIdx + 1);
  const value = line.slice(colonIdx + 1).trim();
  const isAugmented = /[+%\d]/.test(value) && /Quality|Damage|Attacks per Second|Energy Shield|Armour|Evasion/i.test(label);
  return (
    <div className="pn-tip__prop">
      <span className="pn-tip__prop-label">{label} </span>
      <span className={isAugmented ? "pn-tip__prop-aug" : "pn-tip__prop-val"}>{value}</span>
    </div>
  );
}

export default function EntityTooltipCard({
  text,
  kind,
  tooltip,
  fallbackImage,
  anchorRect,
}: {
  text: string;
  kind: EntityLinkKind;
  tooltip?: EntityTooltip;
  fallbackImage?: string;
  anchorRect: DOMRect;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  const style = tooltip?.style ?? (kind === "unique" ? "unique" : kind.startsWith("gem") ? "gem" : "keyword");
  const title = tooltip?.title || text;
  const typeLine = tooltip?.typeLine;
  const imageUrl = tooltip?.image || fallbackImage;

  const viewportW = typeof window !== "undefined" ? window.innerWidth : 1200;
  const viewportH = typeof window !== "undefined" ? window.innerHeight : 800;
  const cardWidth = Math.min(360, viewportW - 24);
  const left = Math.max(12, Math.min(anchorRect.left, viewportW - cardWidth - 12));
  const preferBelow = anchorRect.top < Math.min(360, viewportH * 0.48);

  const positionStyle = preferBelow
    ? { left, top: Math.min(anchorRect.bottom + 8, viewportH - 120), width: cardWidth }
    : { left, bottom: Math.max(12, viewportH - anchorRect.top + 8), width: cardWidth };

  const hasProperties = Boolean(tooltip?.properties?.length);
  const hasRequirements = Boolean(tooltip?.requirements?.length);
  const hasDescriptions = Boolean(tooltip?.descriptions?.length);
  const hasImplicits = Boolean(tooltip?.implicits?.length);
  const hasExplicits = Boolean(tooltip?.explicits?.length);

  return (
    <div
      className={`pn-tip pn-tip--${style}`}
      style={positionStyle}
      role="tooltip"
    >
      <div className="pn-tip__header">
        <div className="pn-tip__title">{title}</div>
        {typeLine && <div className="pn-tip__typeline">{typeLine}</div>}
      </div>

      <div className="pn-tip__body">
        {hasProperties && (
          <div className="pn-tip__section">
            {tooltip!.properties!.map((line, i) => (
              <div key={i}>{renderPropertyLine(line)}</div>
            ))}
          </div>
        )}

        {hasRequirements && (
          <>
            {hasProperties && <div className="pn-tip__sep" />}
            <div className="pn-tip__section">
              {tooltip!.requirements!.map((line, i) => (
                <div key={i}>{renderPropertyLine(line)}</div>
              ))}
            </div>
          </>
        )}

        {hasDescriptions && (
          <>
            {(hasProperties || hasRequirements) && <div className="pn-tip__sep" />}
            <div className="pn-tip__section pn-tip__desc">
              {tooltip!.descriptions!.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </>
        )}

        {hasImplicits && (
          <>
            <div className="pn-tip__sep" />
            <div className="pn-tip__section pn-tip__mods">
              {tooltip!.implicits!.map((mod, i) => (
                <div key={i} className="pn-tip__mod">
                  {mod}
                </div>
              ))}
            </div>
          </>
        )}

        {hasExplicits && (
          <>
            <div className="pn-tip__sep" />
            <div className="pn-tip__section pn-tip__mods">
              {tooltip!.explicits!.map((mod, i) => (
                <div key={i} className="pn-tip__mod">
                  {mod}
                </div>
              ))}
            </div>
          </>
        )}

        {tooltip?.flavour && (
          <>
            <div className="pn-tip__sep" />
            <div className="pn-tip__flavour">{tooltip.flavour}</div>
          </>
        )}

        {imageUrl && !imgFailed && (
          <div className="pn-tip__art-wrap">
            <img
              className="pn-tip__art"
              src={imageUrl}
              alt={title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
            />
          </div>
        )}

        {!tooltip && !imageUrl && (
          <div className="pn-tip__hint">Open on poe2db.tw</div>
        )}
      </div>
    </div>
  );
}
