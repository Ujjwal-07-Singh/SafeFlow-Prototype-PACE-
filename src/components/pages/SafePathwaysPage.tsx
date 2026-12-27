import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import { usePace } from '../../context/PaceContext';
import { ZoneStatus } from '../../types/pace';

function statusBadgeStyle(status: ZoneStatus) {
  if (status === 'safe') return 'bg-zone-safe-container text-on-zone-safe-container';
  if (status === 'rising') return 'bg-zone-rising-container text-on-zone-rising-container';
  return 'bg-zone-critical-container text-on-zone-critical-container';
}

function StatusIcon({ status }: { status: ZoneStatus }) {
  if (status === 'safe') return <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  if (status === 'rising') return <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  return <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
}

export function SafePathwaysPage() {
  const { pathways, choosePathway } = usePace();

  return (
    <div className="flex flex-col gap-3 flex-1">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="font-headline text-xl font-semibold text-light-on-surface">
            Pick a Safe Pathway
          </h2>
          <p className="font-body text-xs text-light-on-surface-variant mt-0.5">
            Leaving urgently? Use an open side gate or exit
          </p>
        </div>
        <span className="font-mono text-xs font-medium text-light-on-surface-variant whitespace-nowrap shrink-0">
          Auto-Split
        </span>
      </div>

      <div className="flex flex-col gap-3 mt-1">
        {pathways.map((p) => {
          const isDisabled = Boolean(p.disabled);
          const isRecommended = Boolean(p.recommended);
          return (
            <button
              key={p.id}
              type="button"
              disabled={isDisabled}
              onClick={() => !isDisabled && choosePathway(p.gate, p.mode)}
              className={`w-full text-left rounded-md p-4 min-h-[72px] flex items-center justify-between gap-3 transition-colors ${
                isDisabled
                  ? 'bg-light-surface-container border border-light-outline-variant opacity-70 cursor-not-allowed'
                  : isRecommended
                  ? 'bg-light-surface-container-lowest border-2 border-light-primary hover:bg-light-surface-container-low cursor-pointer'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary cursor-pointer'
              }`}
            >
              <div className="min-w-0">
                <p className="font-title text-base font-semibold text-light-on-surface">
                  {p.gate}
                </p>
                <p className="font-body text-xs text-light-on-surface-variant mt-0.5">
                  {p.description}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-label font-semibold shrink-0 whitespace-nowrap ${statusBadgeStyle(
                  p.status
                )}`}
              >
                <StatusIcon status={p.status} />
                {p.statusLabel}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-auto pt-2">
        <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-3.5">
          <p className="font-body text-xs text-light-on-surface-variant leading-relaxed">
            Tap any open entry or exit above to get your Safe Pathway Pass without joining the main crowd.
          </p>
        </div>
      </div>
    </div>
  );
}
