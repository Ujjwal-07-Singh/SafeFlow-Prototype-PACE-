import { Footprints, Route, Zap, ArrowRight, RotateCcw } from 'lucide-react';
import { usePace } from '../../context/PaceContext';

export function PathwayPassPage() {
  const {
    selectedGate,
    selectedMode,
    passCode,
    groupSize,
    phone,
    gateRerouted,
    simulateGateBusy,
    resetGateReroute,
    setPage,
  } = usePace();

  return (
    <div className="flex flex-col gap-4 flex-1">
      {/* Auto-Reroute Warning Banner */}
      {gateRerouted && (
        <div
          role="status"
          className="rounded-md bg-zone-rising-container border border-zone-rising px-4 py-3 flex items-start gap-2.5 text-on-zone-rising-container"
        >
          <Route className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-title text-base font-semibold">Gate Getting Busy — Rerouted</p>
            <p className="font-body text-xs mt-1 leading-relaxed">
              East Side Entry (Gate B) just got crowded. P.A.C.E. moved your pathway to{' '}
              <strong>North Walkway (Gate C)</strong> so you avoid the rush.
            </p>
          </div>
        </div>
      )}

      {/* Anonymous Pass Card */}
      <section className="rounded-md bg-light-surface-container-lowest border-2 border-zone-safe p-5 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-md bg-zone-safe-container text-on-zone-safe-container flex items-center justify-center shrink-0">
              <Footprints className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-label text-xs font-semibold text-zone-safe">
                Registered · Private
              </p>
              <h2 className="font-headline text-xl font-semibold text-light-on-surface leading-tight mt-0.5">
                {selectedGate}
              </h2>
            </div>
          </div>
          <span className="px-2 py-1 rounded bg-light-surface-container border border-light-outline-variant font-mono text-xs font-medium text-light-on-surface tabular-nums shrink-0">
            {passCode}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 bg-light-surface-container-low rounded p-3.5 border border-light-outline-variant">
          <div>
            <p className="font-label text-xs font-semibold text-light-on-surface-variant">
              Travel Mode
            </p>
            <p className="font-title text-base font-semibold text-light-on-surface mt-0.5">
              {selectedMode}
            </p>
          </div>
          <div>
            <p className="font-label text-xs font-semibold text-light-on-surface-variant">
              Pathway Status
            </p>
            <p className="font-title text-base font-semibold text-zone-safe mt-0.5">
              Clear &amp; Open
            </p>
          </div>
          <div>
            <p className="font-label text-xs font-semibold text-light-on-surface-variant">
              Party Size
            </p>
            <p className="font-body text-sm font-medium text-light-on-surface mt-0.5">
              {groupSize}
            </p>
          </div>
          <div>
            <p className="font-label text-xs font-semibold text-light-on-surface-variant">
              SMS Alert
            </p>
            <p className="font-mono text-xs font-medium text-light-on-surface mt-1 tabular-nums truncate">
              {phone ? phone : 'On-screen only'}
            </p>
          </div>
        </div>

        <p className="font-body text-xs text-light-on-surface-variant leading-relaxed">
          Your registration stays private and helps P.A.C.E. count live app traffic. If this gate gets busy, we shift you to a calm backup exit.
        </p>

        {!gateRerouted ? (
          <button
            type="button"
            onClick={simulateGateBusy}
            className="w-full min-h-[44px] py-2.5 px-4 rounded-md bg-light-surface-container border border-light-outline-variant text-light-on-surface font-label text-sm font-semibold flex items-center justify-center gap-2 hover:bg-light-surface-container-high transition-colors cursor-pointer"
          >
            <Zap className="w-[18px] h-[18px]" aria-hidden="true" />
            <span>Test: Assigned Gate Gets Busy</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={resetGateReroute}
            className="w-full min-h-[44px] py-2.5 px-4 rounded-md bg-light-surface-container border border-light-outline-variant text-light-on-surface font-label text-sm font-semibold flex items-center justify-center gap-2 hover:bg-light-surface-container-high transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset Pass Route</span>
          </button>
        )}
      </section>

      {/* Next Role in Flow */}
      <div className="mt-auto pt-2">
        <button
          type="button"
          onClick={() => setPage(5)}
          className="w-full min-h-[48px] py-3 px-4 rounded-md bg-light-primary text-light-on-primary font-label text-sm font-semibold flex items-center justify-center gap-2 hover:bg-light-primary-container transition-colors cursor-pointer"
        >
          <span>Next: Staff Crowd Monitor</span>
          <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
