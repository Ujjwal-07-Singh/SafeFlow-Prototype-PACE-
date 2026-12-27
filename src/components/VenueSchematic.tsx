import { usePace } from '../context/PaceContext';
import { ZoneStatus } from '../types/pace';
import { ArrowRight, ShieldAlert, CheckCircle2, Clock } from 'lucide-react';

function statusFill(status: ZoneStatus) {
  if (status === 'safe') return { bg: '#DCFCE7', stroke: '#15803D', text: '#14532D' };
  if (status === 'rising') return { bg: '#FEF3C7', stroke: '#B45309', text: '#78350F' };
  return { bg: '#FEE2E2', stroke: '#B91C1C', text: '#7F1D1D' };
}

export function VenueSchematic() {
  const {
    page,
    searchedPlace,
    currentVenue,
    guardStatus,
    exitBBlocked,
    activeExit,
    selectedGate,
    incidentLog,
    setPage,
  } = usePace();

  const isGateBBlocked = exitBBlocked || activeExit === 'Backup Exit C';
  const mainStatus: ZoneStatus = guardStatus === 'resolved' ? 'rising' : 'critical';
  const gateBStatus: ZoneStatus = isGateBBlocked ? 'critical' : 'safe';
  const gateCStatus: ZoneStatus = 'safe';
  const exitDStatus: ZoneStatus = 'rising';

  const mainColors = statusFill(mainStatus);
  const bColors = statusFill(gateBStatus);
  const cColors = statusFill(gateCStatus);
  const dColors = statusFill(exitDStatus);

  const highlightGateB = selectedGate.includes('Gate B') && !isGateBBlocked;
  const highlightGateC = selectedGate.includes('Gate C') || activeExit === 'Backup Exit C';
  const highlightExitD = selectedGate.includes('Exit D');

  return (
    <aside className="hidden lg:flex flex-col gap-5 h-full">
      {/* Live Pathway Map Card */}
      <section className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-label text-xs font-semibold text-light-on-surface-variant">
              Live pathway overview · {page >= 5 ? currentVenue.title : searchedPlace}
            </p>
            <h2 className="font-headline text-xl font-semibold text-light-on-surface mt-1">
              Crowd equilibrium map
            </h2>
          </div>
          <div className="text-right shrink-0">
            <p className="font-mono text-sm font-semibold text-light-on-surface tabular-nums">
              {currentVenue.appCount.toLocaleString()}
            </p>
            <p className="font-body text-xs text-light-on-surface-variant">in app</p>
          </div>
        </div>

        {/* Clean Architectural SVG Venue & Gate Flow Diagram */}
        <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-3 overflow-hidden">
          <svg
            viewBox="0 0 600 320"
            className="w-full h-auto block"
            role="img"
            aria-label="Live crowd flow schematic showing Main Gate, East Gate B, North Walkway Gate C, and South Exit D"
          >
            {/* Outer concourse grid lines */}
            <defs>
              <pattern id="pace-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E4E2DF" strokeWidth="1" />
              </pattern>
            </defs>
            <rect x="0" y="0" width="600" height="320" fill="url(#pace-grid)" rx="6" />

            {/* Pathway corridors */}
            {/* Center to North C */}
            <path
              d="M 285 160 L 285 68"
              fill="none"
              stroke={highlightGateC ? '#15803D' : '#DDC1B3'}
              strokeWidth={highlightGateC ? '8' : '6'}
              strokeDasharray={highlightGateC ? 'none' : '8 6'}
              strokeLinecap="round"
            />
            {/* Center to East B */}
            <path
              d="M 355 160 L 456 160"
              fill="none"
              stroke={isGateBBlocked ? '#B91C1C' : highlightGateB ? '#15803D' : '#DDC1B3'}
              strokeWidth={highlightGateB || isGateBBlocked ? '8' : '6'}
              strokeDasharray={isGateBBlocked ? '6 6' : 'none'}
              strokeLinecap="round"
            />
            {/* Center to Main Gate (West) */}
            <path
              d="M 215 160 L 128 160"
              fill="none"
              stroke="#B91C1C"
              strokeWidth="6"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
            {/* Center to South D */}
            <path
              d="M 285 198 L 285 256"
              fill="none"
              stroke={highlightExitD ? '#B45309' : '#DDC1B3'}
              strokeWidth={highlightExitD ? '8' : '6'}
              strokeLinecap="round"
            />

            {/* Blocked X mark on Gate B line */}
            {isGateBBlocked && (
              <g transform="translate(405, 160)">
                <circle r="11" fill="#B91C1C" />
                <path d="M -4.5 -4.5 L 4.5 4.5 M 4.5 -4.5 L -4.5 4.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
              </g>
            )}

            {/* Central Concourse Hub */}
            <g>
              <rect x="200" y="122" width="170" height="76" rx="8" fill={mainColors.bg} stroke={mainColors.stroke} strokeWidth="2" />
              <text x="285" y="150" textAnchor="middle" fill={mainColors.text} fontFamily="Archivo, sans-serif" fontSize="14" fontWeight="700">
                {page >= 5 ? currentVenue.zones[1].name : 'Center Hall'}
              </text>
              <text x="285" y="169" textAnchor="middle" fill={mainColors.text} fontFamily="Outfit, sans-serif" fontSize="11.5" fontWeight="500">
                {guardStatus === 'resolved'
                  ? 'Flow steady · Safe'
                  : guardStatus === 'en_route'
                  ? 'Guard 04 clearing'
                  : 'Too tight · Avoid'}
              </text>
              <text x="285" y="186" textAnchor="middle" fill={mainColors.text} fontFamily="Spline Sans Mono, monospace" fontSize="10.5" fontWeight="600">
                {page >= 5 ? `${currentVenue.zones[1].occupancyPct}% FULL` : 'MAIN CONCOURSE'}
              </text>
            </g>

            {/* Guard 04 badge near Center Hall */}
            <g transform="translate(178, 112)">
              <rect x="0" y="0" width="66" height="22" rx="4" fill={guardStatus === 'resolved' ? '#15803D' : '#903F00'} />
              <text x="33" y="14.5" textAnchor="middle" fill="#FFFFFF" fontFamily="Outfit, sans-serif" fontSize="10" fontWeight="600">
                {guardStatus === 'resolved' ? 'G-04 Safe' : guardStatus === 'en_route' ? 'G-04 Moving' : 'Guard 04'}
              </text>
            </g>

            {/* North Walkway (Gate C) */}
            <g onClick={() => setPage(3)} className="cursor-pointer">
              <rect
                x="196"
                y="16"
                width="178"
                height="56"
                rx="8"
                fill={cColors.bg}
                stroke={highlightGateC ? '#903F00' : cColors.stroke}
                strokeWidth={highlightGateC ? '3' : '2'}
              />
              <text x="285" y="39" textAnchor="middle" fill={cColors.text} fontFamily="Archivo, sans-serif" fontSize="13" fontWeight="700">
                North Walkway (Gate C)
              </text>
              <text x="285" y="57" textAnchor="middle" fill={cColors.text} fontFamily="Outfit, sans-serif" fontSize="11">
                {activeExit === 'Backup Exit C' ? 'Active backup · Open' : 'Open · Calm · +6 min'}
              </text>
            </g>

            {/* Main Gate (West - Closed) */}
            <g>
              <rect x="16" y="128" width="124" height="64" rx="8" fill="#FEE2E2" stroke="#B91C1C" strokeWidth="2" />
              <text x="78" y="153" textAnchor="middle" fill="#7F1D1D" fontFamily="Archivo, sans-serif" fontSize="12.5" fontWeight="700">
                Main Gate
              </text>
              <text x="78" y="171" textAnchor="middle" fill="#7F1D1D" fontFamily="Outfit, sans-serif" fontSize="11">
                Closed · Packed
              </text>
            </g>

            {/* East Side Entry (Gate B) */}
            <g onClick={() => !isGateBBlocked && setPage(3)} className={isGateBBlocked ? '' : 'cursor-pointer'}>
              <rect
                x="442"
                y="128"
                width="142"
                height="64"
                rx="8"
                fill={bColors.bg}
                stroke={highlightGateB ? '#903F00' : bColors.stroke}
                strokeWidth={highlightGateB ? '3' : '2'}
              />
              <text x="513" y="153" textAnchor="middle" fill={bColors.text} fontFamily="Archivo, sans-serif" fontSize="12.5" fontWeight="700">
                East Gate B
              </text>
              <text x="513" y="171" textAnchor="middle" fill={bColors.text} fontFamily="Outfit, sans-serif" fontSize="11">
                {isGateBBlocked ? 'Blocked · Rerouted' : 'Safe · Open · +4 min'}
              </text>
            </g>

            {/* South Side Exit D */}
            <g onClick={() => setPage(3)} className="cursor-pointer">
              <rect
                x="202"
                y="248"
                width="166"
                height="56"
                rx="8"
                fill={dColors.bg}
                stroke={highlightExitD ? '#903F00' : dColors.stroke}
                strokeWidth={highlightExitD ? '3' : '2'}
              />
              <text x="285" y="271" textAnchor="middle" fill={dColors.text} fontFamily="Archivo, sans-serif" fontSize="13" fontWeight="700">
                South Side Exit D
              </text>
              <text x="285" y="289" textAnchor="middle" fill={dColors.text} fontFamily="Outfit, sans-serif" fontSize="11">
                Busy · Steady flow
              </text>
            </g>
          </svg>
        </div>

        {/* Clean Unboxed Status Strip (Zero-Pill Discipline) */}
        <div className="grid grid-cols-3 gap-4 pt-1 border-t border-light-outline-variant">
          <div>
            <p className="font-label text-xs text-light-on-surface-variant">Active exit sign</p>
            <p className="font-title text-sm font-semibold text-zone-safe mt-0.5 flex items-center gap-1">
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              <span>{activeExit}</span>
            </p>
          </div>
          <div>
            <p className="font-label text-xs text-light-on-surface-variant">Guard 04</p>
            <p className="font-title text-sm font-semibold text-light-on-surface mt-0.5">
              {guardStatus === 'resolved' ? 'Area clear' : guardStatus === 'en_route' ? 'On the way' : 'Alerted'}
            </p>
          </div>
          <div>
            <p className="font-label text-xs text-light-on-surface-variant">Your pass route</p>
            <p className="font-title text-sm font-semibold text-light-primary mt-0.5 truncate">
              {selectedGate.replace('East Side Entry ', '').replace('North Walkway ', '').replace('South Side ', '')}
            </p>
          </div>
        </div>
      </section>

      {/* Live Shared Activity Log across all 7 pages */}
      <section className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-4 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-title text-base font-semibold text-light-on-surface">
            Recent flow updates
          </h3>
          <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
            {incidentLog.length} events
          </span>
        </div>

        <ul className="divide-y divide-light-outline-variant/60">
          {incidentLog.slice(0, 5).map((entry) => (
            <li key={entry.id} className="py-2.5 flex items-start gap-3">
              <span className="mt-0.5 shrink-0">
                {entry.tone === 'critical' ? (
                  <ShieldAlert className="w-4 h-4 text-zone-critical" aria-hidden="true" />
                ) : entry.tone === 'safe' ? (
                  <CheckCircle2 className="w-4 h-4 text-zone-safe" aria-hidden="true" />
                ) : (
                  <Clock className="w-4 h-4 text-light-primary" aria-hidden="true" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-body text-sm text-light-on-surface leading-snug">{entry.text}</p>
              </div>
              <span className="font-mono text-xs text-light-on-surface-variant tabular-nums shrink-0">
                {entry.time}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
