import type { TreeNode, DiffEntry, NodeOverride } from "../../../types";
import { cleanStat, KIND_LABEL } from "../../../lib/text";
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
  className,
  note,
}: Props) {
  const kindClass =
    node.kind === "keystone" ? "k-keystone" : node.kind.includes("otable") ? "k-notable" : "";
  const showDiff = diffOn && diff && diff.status !== "removed";

  // When a class is selected, some shared start nodes show a class-specific variant.
  const name = override?.name || node.name || "Unnamed";
  const stats = override?.stats ?? node.stats;

  return (
    <TreeTooltipFrame x={x} y={y} className={kindClass}>
      <div className="tooltip__name">{name}</div>
      <div className="tooltip__kind">
        {KIND_LABEL[node.kind]}
        {override ? ` · ${className} variant` : node.ascendancyId ? ` · ${node.ascendancyId}` : ""}
      </div>
      {stats.map((s, i) =>
        cleanStat(s)
          .split("\n")
          .map((line, j) => (
            <div className="tooltip__stat" key={`${i}-${j}`}>
              {line}
            </div>
          ))
      )}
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
