import { AlertTriangle, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { usePace } from '../../context/PaceContext';

export function GuardDispatchPage() {
  const {
    guardStatus,
    exitBBlocked,
    activeExit,
    confirmGuardGoing,
    triggerExitBBlocked,
    switchToBackupExitC,
    markAreaSafe,
    resetGuardSimulation,
    visitorToast,
    setPage,
  } = usePace();

  const isSafe = guardStatus === 'resolved';
  const isEnRoute = guardStatus === 'en_route';

  return (
    <div className="flex flex-col gap-4 flex-1">
      {/* Active Guard Action Card */}
      <article
        className={`rounded-md bg-light-surface-container-lowest border-2 p-5 flex flex-col gap-4 ${
          isSafe ? 'border-zone-safe' : isEnRoute ? 'border-zone-rising' : 'border-zone-critical'
        }`}
      >
        <header className="flex items-start justify-between gap-3">
          <div>
            <p
              className={`font-label text-xs font-semibold ${
                isSafe ? 'text-zone-safe' : isEnRoute ? 'text-zone-rising' : 'text-zone-critical'
              }`}
            >
              {isSafe ? 'Resolved · Guard 04' : 'Urgent · Guard 04'}
            </p>
            <h2 className="font-headline text-xl font-semibold text-light-on-surface mt-1">
              North Stairs (25m)
            </h2>
          </div>
          <span
            className={`px-2.5 py-1 rounded text-xs font-label font-semibold shrink-0 whitespace-nowrap ${
              isSafe
                ? 'bg-zone-safe text-on-zone-safe'
                : isEnRoute
                ? 'bg-zone-rising text-on-zone-rising'
                : 'bg-zone-critical text-on-zone-critical'
            }`}
          >
            {isSafe ? 'Safe' : isEnRoute ? 'En Route' : 'Too Tight'}
          </span>
        </header>

        <p className="font-body text-sm text-light-on-surface leading-relaxed">
          {isSafe ? (
            <>
              Crowd flow is back to normal at North Stairs. Continue guiding travelers calmly toward{' '}
              <strong>{activeExit}</strong>.
            </>
          ) : (
            <>
              People are pushing at the stairs. Walk there now and point travelers to{' '}
              <strong>{activeExit}</strong>.
            </>
          )}
        </p>

        <div className="flex flex-col gap-2">
          <button
            type="button"
            disabled={isEnRoute || isSafe}
            onClick={confirmGuardGoing}
            className={`w-full min-h-[46px] py-2.5 px-4 rounded-md font-label text-sm font-semibold transition-colors ${
              isEnRoute || isSafe
                ? 'bg-light-primary text-light-on-primary opacity-60 cursor-not-allowed'
                : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container cursor-pointer'
            }`}
          >
            {isSafe
              ? 'Cleared · Guard On Site'
              : isEnRoute
              ? 'On the Way · Alerted'
              : 'I Am Going Now'}
          </button>

          {exitBBlocked && (
            <button
              type="button"
              onClick={switchToBackupExitC}
              className="w-full min-h-[46px] py-2.5 px-4 rounded-md bg-light-secondary text-light-on-secondary font-label text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
            >
              Switch to Backup Exit C
            </button>
          )}
        </div>
      </article>

      {/* Unexpected Situation Handler */}
      <section className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <p className="font-label text-xs font-semibold text-light-on-surface-variant">
            If Something Goes Wrong
          </p>
          <AlertTriangle className="w-4 h-4 text-zone-rising shrink-0" aria-hidden="true" />
        </div>

        {exitBBlocked && (
          <div
            role="alert"
            className="rounded bg-zone-critical-container border border-zone-critical p-3 text-on-zone-critical-container"
          >
            <p className="font-body text-xs leading-relaxed">
              Exit B is blocked! Tap &ldquo;Switch to Backup Exit C&rdquo; above to reroute everyone.
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={triggerExitBBlocked}
          className="w-full min-h-[44px] py-2 px-4 rounded bg-light-surface-container border border-light-outline-variant font-label text-xs font-semibold text-light-on-surface hover:border-light-primary transition-colors cursor-pointer"
        >
          Test: Exit B Blocked
        </button>

        <button
          type="button"
          onClick={markAreaSafe}
          className="w-full min-h-[44px] py-2 px-4 rounded bg-zone-safe-container border border-zone-safe font-label text-xs font-semibold text-on-zone-safe-container hover:opacity-95 transition-opacity cursor-pointer"
        >
          Mark Area Safe (Done)
        </button>

        {(isSafe || isEnRoute || exitBBlocked || activeExit === 'Backup Exit C') && (
          <button
            type="button"
            onClick={resetGuardSimulation}
            className="w-full min-h-[40px] py-1.5 px-4 rounded font-label text-xs font-semibold text-light-on-surface-variant hover:text-light-on-surface flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Simulation</span>
          </button>
        )}
      </section>

      {visitorToast && (
        <div
          role="status"
          className="rounded-md bg-zone-safe-container border border-zone-safe p-3.5 text-on-zone-safe-container flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <p className="font-body text-xs">{visitorToast}</p>
        </div>
      )}

      <div className="mt-auto pt-2">
        <button
          type="button"
          onClick={() => setPage(7)}
          className="w-full min-h-[48px] py-3 px-4 rounded-md bg-light-surface-container border border-light-outline-variant text-light-on-surface font-label text-sm font-semibold flex items-center justify-center gap-2 hover:border-light-primary transition-colors cursor-pointer"
        >
          <span>Next: Public Sign &amp; SMS</span>
          <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
