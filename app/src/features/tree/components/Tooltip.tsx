import type { TreeNode, DiffEntry, NodeOverride } from "../../../types";
import { cleanStat, KIND_LABEL } from "../../../lib/text";
import { scaleStatText } from "../../sharedTree/stats/aggregateTreeStats.mjs";
import { DIFF_COLORS } from "../diff";
import MarkupText from "../../../components/MarkupText";
import TreeTooltipFrame from "../../sharedTree/components/TreeTooltipFrame";

interface Props {
  node: TreeNode;
  x: number;
  y: number;
  diff: DiffEntry | undefined;
  diffOn: boolean;
  override?: NodeOverride;
  selectedVariantEffect?: number;
  smallPassiveBonus?: number;
  className?: string;
  note?: string;
}

const DIFF_LABEL: Record<string, string> = {
  added: "Added in selected tree",
  removed: "Removed from selected tree",
  stats: "Stats changed",
  renamed: "Renamed",
  moved: "Moved",
};

export default function Tooltip({
  node,
  x,
  y,
  diff,
  diffOn,
  override,
  selectedVariantEffect,
  smallPassiveBonus = 0,
  className,
  note,
}: Props) {
  const kindClass =
    node.kind === "keystone" ? "k-keystone" : node.kind.includes("otable") ? "k-notable" : "";
  const showDiff = diffOn && diff && diff.status !== "removed";

  // When a class is selected, some shared start nodes show a class-specific variant.
  const name = override?.name || node.name || "Unnamed";
  const stats = override?.stats ?? node.stats;
  const smallMultiplier = node.kind === "small" && smallPassiveBonus > 0 ? 1 + smallPassiveBonus / 100 : 1;

  return (
    <TreeTooltipFrame x={x} y={y} className={kindClass}>
      <div className="tooltip__name">{name}</div>
      <div className="tooltip__kind">
        {KIND_LABEL[node.kind]}
        {override ? ` · ${className} variant` : node.ascendancyId ? ` · ${node.ascendancyId}` : ""}
      </div>
      {smallMultiplier !== 1 && (
        <div className="tooltip__boost-badge">
          +{smallPassiveBonus}% Small Passive Effect
        </div>
      )}
      {stats.map((s, i) => {
        const cleaned = cleanStat(s);
        const scaled = smallMultiplier !== 1 ? scaleStatText(cleaned, smallMultiplier) : cleaned;
        const boosted = scaled !== cleaned;
        return scaled.split("\n").map((line, j) => (
          <div className={`tooltip__stat${boosted ? " tooltip__stat--boosted" : ""}`} key={`${i}-${j}`}>
            {line}
            {boosted && j === 0 && (
              <span className="tooltip__stat-base"> (base: {cleaned.split("\n")[0]})</span>
            )}
          </div>
        ));
      })}
      {node.stats.length === 0 && node.kind === "mastery" && (
        <div className="tooltip__stat" style={{ color: "var(--ink-faint)" }}>
          Mastery — grants a choice of bonuses.
        </div>
      )}
      {node.variantEffects && node.variantEffects.length > 0 && (
        <div className="tooltip__variants">
          <div className="tooltip__variants-title">
            {selectedVariantEffect != null ? "Selected Option (click to change)" : "Click to choose 1 option"}
          </div>
          {node.variantEffects.map((variant, idx) => {
            const active = selectedVariantEffect === variant.effect;
            return (
              <div
                key={variant.effect}
                className={`tooltip__variant${active ? " tooltip__variant--active" : ""}`}
              >
                <div className="tooltip__variant-name">
                  {variant.label || `Option ${idx + 1}`}
                  {active ? " ✓" : ""}
                </div>
                {variant.stats.map((s, si) =>
                  cleanStat(s)
                    .split("\n")
                    .map((line, li) => (
                      <div className="tooltip__variant-stat" key={`${si}-${li}`}>
                        {line}
                      </div>
                    )),
                )}
              </div>
            );
          })}
        </div>
      )}
      {node.flavourText.length > 0 && (
        <div className="tooltip__flavour">{node.flavourText.join(" ")}</div>
      )}

      {note && note.trim() && (
        <div className="tooltip__note">
          <MarkupText text={note} />
        </div>
      )}

      {showDiff && (
        <div className="tooltip__diff">
          <span
            className="tooltip__diff-tag"
            style={{
              background: DIFF_COLORS[diff!.status] + "22",
              color: DIFF_COLORS[diff!.status],
              border: `1px solid ${DIFF_COLORS[diff!.status]}55`,
            }}
          >
            {DIFF_LABEL[diff!.status]}
          </span>
          {diff!.status === "renamed" && (
            <div className="tooltip__old">{diff!.oldName}</div>
          )}
          {diff!.status === "stats" && diff!.oldStats && (
            <>
              {diff!.oldStats.map((s, i) => (
                <div className="tooltip__old" key={i}>
                  {cleanStat(s)}
                </div>
              ))}
              <div style={{ height: 6 }} />
              {diff!.newStats!.map((s, i) => (
                <div className="tooltip__new" key={i}>
                  {cleanStat(s)}
                </div>
              ))}
            </>
          )}
        </div>
      )}
    </TreeTooltipFrame>
  );
}
