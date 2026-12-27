import { ArrowRight } from 'lucide-react';
import { usePace } from '../../context/PaceContext';
import { VenueId, ZoneStatus } from '../../types/pace';

const VENUE_TABS: { id: VenueId; label: string }[] = [
  { id: 'metro', label: 'Metro' },
  { id: 'concert', label: 'Concert' },
  { id: 'temple', label: 'Temple' },
];

function metricColor(status: ZoneStatus) {
  if (status === 'safe') return 'text-zone-safe';
  if (status === 'rising') return 'text-zone-rising';
  return 'text-zone-critical';
}

function zoneCardClass(status: ZoneStatus) {
  if (status === 'safe') {
    return {
      box: 'bg-zone-safe-container border-2 border-zone-safe',
      text: 'text-on-zone-safe-container',
    };
  }
  if (status === 'rising') {
    return {
      box: 'bg-zone-rising-container border-2 border-zone-rising',
      text: 'text-on-zone-rising-container',
    };
  }
  return {
    box: 'bg-zone-critical-container border-2 border-zone-critical',
    text: 'text-on-zone-critical-container',
  };
}

export function StaffMonitorPage() {
  const { venueId, setVenueId, currentVenue, setPage } = usePace();

  return (
    <div className="flex flex-col gap-4 flex-1">
      {/* 3-Place Venue Switcher */}
      <div
        role="tablist"
        aria-label="Pick a venue"
        className="grid grid-cols-3 gap-1 p-1 rounded-md bg-light-surface-container border border-light-outline-variant"
      >
        {VENUE_TABS.map((tab) => {
          const active = venueId === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setVenueId(tab.id)}
              className={`min-h-[40px] px-2 py-1.5 rounded font-label text-xs font-semibold text-center whitespace-nowrap cursor-pointer transition-colors ${
                active
                  ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                  : 'text-light-on-surface-variant border border-transparent hover:text-light-on-surface'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Compact 3-Metric Summary */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-3">
          <p className="font-label text-xs font-semibold text-light-on-surface-variant">Crowd</p>
          <p className={`font-title text-base font-semibold mt-1 ${metricColor(currentVenue.crowdStatus)}`}>
            {currentVenue.crowd}
          </p>
        </div>
        <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-3">
          <p className="font-label text-xs font-semibold text-light-on-surface-variant">Flow</p>
          <p className={`font-title text-base font-semibold mt-1 ${metricColor(currentVenue.flowStatus)}`}>
            {currentVenue.flow}
          </p>
        </div>
        <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-3">
          <p className="font-label text-xs font-semibold text-light-on-surface-variant">Open Exit</p>
          <p className="font-title text-base font-semibold text-zone-safe mt-1 truncate">
            {currentVenue.openExit}
          </p>
        </div>
      </div>

      {/* Live Zones Map */}
      <section className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-title text-base font-semibold text-light-on-surface truncate">
            {currentVenue.title}
          </h2>
          <span className="font-mono text-xs font-medium text-light-on-surface-variant tabular-nums whitespace-nowrap shrink-0">
            {currentVenue.appCount.toLocaleString()} in app
          </span>
        </div>

        <div className="flex flex-col gap-2.5">
          {currentVenue.zones.map((zone) => {
            const styles = zoneCardClass(zone.status);
            return (
              <div
                key={zone.id}
                className={`rounded-md p-4 flex items-center justify-between gap-3 ${styles.box}`}
              >
                <div className="min-w-0">
                  <p className={`font-title text-base font-semibold ${styles.text}`}>
                    {zone.name}
                  </p>
                  <p className={`font-body text-xs mt-0.5 ${styles.text}`}>
                    {zone.note}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className={`font-label text-xs font-semibold whitespace-nowrap ${styles.text}`}>
                    {zone.label}
                  </p>
                  <p className={`font-mono text-xs tabular-nums mt-0.5 opacity-90 ${styles.text}`}>
                    {zone.occupancyPct}%
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Next Page Button */}
      <div className="mt-auto pt-2">
        <button
          type="button"
          onClick={() => setPage(6)}
          className="w-full min-h-[48px] py-3 px-4 rounded-md bg-light-primary text-light-on-primary font-label text-sm font-semibold flex items-center justify-center gap-2 hover:bg-light-primary-container transition-colors cursor-pointer"
        >
          <span>Next: Guard Dispatch &amp; Alerts</span>
          <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
