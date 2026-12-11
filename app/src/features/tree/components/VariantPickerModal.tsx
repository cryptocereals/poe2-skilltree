import { cleanStat } from "../../../lib/text";
import type { TreeNode } from "../../../types";
import "./VariantPickerModal.css";

interface Props {
  node: TreeNode | null;
  allocated: boolean;
  selectedEffect: number | undefined;
  canAllocate: boolean;
  onSelect: (node: TreeNode, effect: number) => void;
  onDeallocate: (node: TreeNode) => void;
  onClose: () => void;
}

export default function VariantPickerModal({
  node,
  allocated,
  selectedEffect,
  canAllocate,
  onSelect,
  onDeallocate,
  onClose,
}: Props) {
  if (!node || !node.variantEffects?.length) return null;

  return (
    <div
      className="vp-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="vp-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="vp-title"
      >
        <header className="vp-header">
          <div className="vp-header__text">
            <span className="vp-kicker">
              {node.ascendancyId ? `${node.ascendancyId} · Multi-Choice` : "Multi-Choice Passive"}
            </span>
            <h2 id="vp-title" className="vp-title">
              {node.name}
            </h2>
          </div>
          <button
            type="button"
            className="vp-close"
            aria-label="Close variant picker"
            onClick={onClose}
          >
            ✕
          </button>
        </header>

        {node.flavourText.length > 0 && (
          <p className="vp-flavour">{node.flavourText.join(" ")}</p>
        )}

        <div className="vp-list" role="radiogroup" aria-label={`Options for ${node.name}`}>
          {node.variantEffects.map((variant, index) => {
            const active = allocated && selectedEffect === variant.effect;
            const disabled = !allocated && !canAllocate;
            return (
              <button
                key={variant.effect}
                type="button"
                role="radio"
                aria-checked={active}
                disabled={disabled}
                className={`vp-option${active ? " vp-option--active" : ""}`}
                onClick={() => {
                  onSelect(node, variant.effect);
                  onClose();
                }}
              >
                <div className="vp-option__head">
                  <span className="vp-option__name">
                    {variant.label || `Option ${index + 1}`}
                  </span>
                  {active && <span className="vp-option__badge">Selected</span>}
                </div>
                <div className="vp-option__stats">
                  {variant.stats.map((stat, statIdx) =>
                    cleanStat(stat)
                      .split("\n")
                      .map((line, lineIdx) => (
                        <div key={`${statIdx}-${lineIdx}`} className="vp-option__stat">
                          {line}
                        </div>
                      )),
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <footer className="vp-footer">
          {!allocated && !canAllocate ? (
            <span className="vp-hint">
              Not enough Ascendancy points or path is unreachable.
            </span>
          ) : (
            <span className="vp-hint">
              {allocated
                ? "Click another option to switch, or deallocate the node."
                : "Selecting an option will allocate this passive."}
            </span>
          )}
          <div className="vp-footer__actions">
            {allocated && (
              <button
                type="button"
                className="vp-btn vp-btn--danger"
                onClick={() => {
                  onDeallocate(node);
                  onClose();
                }}
              >
                Deallocate
              </button>
            )}
            <button type="button" className="vp-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
