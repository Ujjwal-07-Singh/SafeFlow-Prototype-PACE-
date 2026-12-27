import { Route, ArrowRight, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { usePace } from '../../context/PaceContext';

export function CrowdCheckPage() {
  const { searchedPlace, groupSize, guardStatus, activeExit, exitBBlocked, setPage } = usePace();

  const isSafe = guardStatus === 'resolved';
  const safeGateLabel = activeExit === 'Backup Exit C' || exitBBlocked ? 'North Gate C' : 'East Gate B';

  return (
    <div className="flex flex-col gap-4 flex-1">
      {/* Live Crowd Check Result Card */}
      <article
        className={`rounded-md bg-light-surface-container-lowest border-2 p-5 flex flex-col gap-4 ${
          isSafe ? 'border-zone-safe' : 'border-zone-critical'
        }`}
      >
        <header className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-label text-xs font-semibold text-light-on-surface-variant">
              Checked right now · {groupSize}
            </p>
            <h2 className="font-headline text-xl font-semibold text-light-on-surface mt-1 break-words">
              {searchedPlace || 'Searched Destination'}
            </h2>
          </div>
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-label font-semibold shrink-0 whitespace-nowrap ${
              isSafe
                ? 'bg-zone-safe text-on-zone-safe'
                : 'bg-zone-critical text-on-zone-critical'
            }`}
          >
            {isSafe ? (
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            {isSafe ? 'Safe' : 'Too Tight'}
          </span>
        </header>

        <div className="grid grid-cols-2 gap-3 bg-light-surface-container-low rounded p-3.5 border border-light-outline-variant">
          <div>
            <p className="font-label text-xs font-semibold text-light-on-surface-variant">
              Main Path
            </p>
            <p
              className={`font-title text-base font-semibold mt-0.5 ${
                isSafe ? 'text-zone-safe' : 'text-zone-critical'
              }`}
            >
              {isSafe ? 'Open · Steady' : 'Avoid · Packed'}
            </p>
          </div>
          <div>
            <p className="font-label text-xs font-semibold text-light-on-surface-variant">
              Safe Entry / Exit
            </p>
            <p className="font-title text-base font-semibold text-zone-safe mt-0.5">
              {safeGateLabel}
            </p>
          </div>
        </div>

        <p className="font-body text-sm text-light-on-surface leading-relaxed">
          {isSafe
            ? 'Crowd flow is now moving normally. You can walk through the open side entries or exit calmly.'
            : exitBBlocked
            ? 'The main area is packed and Exit B is currently blocked. Follow North Walkway (Gate C) for a calm, open route.'
            : 'The main area is packed right now. If you need to leave urgently, do not use the main gate—follow a safe side entry or exit pathway instead.'}
        </p>
      </article>

      {/* Safe Pathway Splitting Info Card */}
      <section className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-4 flex items-start gap-3">
        <Route className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="font-title text-base font-semibold text-light-on-surface">
            Safe Pathway Splitting
          </p>
          <p className="font-body text-xs text-light-on-surface-variant mt-1 leading-relaxed">
            P.A.C.E. spreads urgent travelers across open side entries and exits so everyone is never sent down the same crowded path.
          </p>
        </div>
      </section>

      {/* Primary Next Step */}
      <div className="mt-auto pt-2 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => setPage(3)}
          className="w-full min-h-[48px] py-3 px-4 rounded-md bg-light-primary text-light-on-primary font-label text-sm font-semibold flex items-center justify-center gap-2 hover:bg-light-primary-container transition-colors cursor-pointer"
        >
          <span>Choose Safe Entry / Exit</span>
          <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setPage(1)}
          className="w-full min-h-[44px] py-2 text-center font-label text-xs font-semibold text-light-on-surface-variant hover:text-light-on-surface transition-colors cursor-pointer"
        >
          Search Another Place
        </button>
      </div>
    </div>
  );
}
