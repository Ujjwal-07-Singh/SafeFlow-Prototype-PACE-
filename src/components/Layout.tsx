import { ReactNode } from 'react';
import { ArrowLeft, Radio } from 'lucide-react';
import { usePace } from '../context/PaceContext';
import { PAGE_META, PacePage } from '../types/pace';
import { VenueSchematic } from './VenueSchematic';

const TOP_NAV: { label: string; page: PacePage }[] = [
  { label: 'Check Crowd', page: 2 },
  { label: 'Pathways', page: 3 },
  { label: 'Monitor', page: 5 },
  { label: 'Guard', page: 6 },
  { label: 'Public Sign', page: 7 },
];

const ALL_STEPS: PacePage[] = [1, 2, 3, 4, 5, 6, 7];

export function Layout({ children }: { children: ReactNode }) {
  const { page, setPage, lang, setLang } = usePace();
  const meta = PAGE_META[page];

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {/* Desktop Top Bar (3-zone contract: wordmark — 5 links — 1 language switch) */}
      <header className="hidden lg:flex items-center justify-between gap-8 h-16 px-8 max-w-6xl w-full mx-auto border-b border-light-outline-variant bg-light-surface">
        <button
          type="button"
          onClick={() => setPage(1)}
          className="font-display text-xl font-bold tracking-tight text-light-on-surface whitespace-nowrap shrink-0 hover:text-light-primary transition-colors cursor-pointer"
        >
          P.A.C.E.
        </button>

        <nav aria-label="Primary" className="flex items-center gap-7">
          {TOP_NAV.map((item) => {
            const active = page === item.page || (item.page === 2 && (page === 1 || page === 4));
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => setPage(item.page)}
                className={`font-label text-sm font-semibold whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors cursor-pointer ${
                  active && page === item.page
                    ? 'text-light-primary border-light-primary'
                    : 'text-light-on-surface-variant border-transparent hover:text-light-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            className={`px-4 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-xs font-semibold hover:border-light-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              lang === 'en' ? 'font-devanagari' : ''
            }`}
          >
            {lang === 'en' ? 'हिन्दी' : 'English'}
          </button>
        </div>
      </header>

      {/* Mobile Header (Faithful to Stitch HTML pages) */}
      <header className="lg:hidden sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 py-3 flex items-center justify-between gap-2 min-h-[56px]">
        {page === 1 ? (
          <>
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-9 h-9 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                <Radio className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h1 className="font-headline text-base font-semibold leading-tight text-light-on-surface">
                  P.A.C.E.
                </h1>
                <p className="font-body text-xs text-light-on-surface-variant truncate">
                  Predictive alert &amp; crowd equilibrium
                </p>
              </div>
            </div>
            <div
              role="tablist"
              aria-label="Language"
              className="inline-flex items-center p-0.5 rounded-md bg-light-surface-container border border-light-outline-variant shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={lang === 'en'}
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded font-label text-xs font-semibold whitespace-nowrap cursor-pointer ${
                  lang === 'en'
                    ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                    : 'text-light-on-surface-variant border border-transparent'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={lang === 'hi'}
                onClick={() => setLang('hi')}
                className={`px-2.5 py-1 rounded font-devanagari text-xs font-semibold whitespace-nowrap cursor-pointer ${
                  lang === 'hi'
                    ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                    : 'text-light-on-surface-variant border border-transparent'
                }`}
              >
                हिन्दी
              </button>
            </div>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => meta.backPage && setPage(meta.backPage)}
              className="inline-flex items-center gap-1 min-h-[44px] pr-2 text-light-on-surface font-label text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>{meta.backLabel}</span>
            </button>
            <h1 className="font-headline text-base font-semibold text-light-on-surface truncate">
              {meta.title}
            </h1>
            <span className="font-mono text-xs font-medium text-light-on-surface-variant tabular-nums shrink-0">
              {page} / 7
            </span>
          </>
        )}
      </header>

      {/* Desktop Step Rail (clean inline workflow switcher for Pages 1–7) */}
      <nav
        aria-label="Workflow steps"
        className="hidden lg:flex items-center justify-between gap-2 max-w-6xl w-full mx-auto px-8 pt-6 pb-2"
      >
        <div className="flex items-center gap-1.5 flex-wrap">
          {ALL_STEPS.map((stepNum, idx) => {
            const active = page === stepNum;
            return (
              <div key={stepNum} className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPage(stepNum)}
                  className={`px-3 py-1.5 rounded-md font-label text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  <span className="font-mono mr-1.5 tabular-nums">{stepNum}.</span>
                  {PAGE_META[stepNum].shortLabel}
                </button>
                {idx < ALL_STEPS.length - 1 && (
                  <span className="text-light-outline-variant text-xs select-none" aria-hidden="true">
                    ·
                  </span>
                )}
              </div>
            );
          })}
        </div>
        <span className="font-mono text-xs text-light-on-surface-variant tabular-nums whitespace-nowrap shrink-0">
          Step {page} / 7
        </span>
      </nav>

      {/* Main Responsive Workspace */}
      <main className="flex-1 w-full max-w-md mx-auto lg:max-w-6xl lg:px-8 lg:py-6 p-4 flex flex-col">
        <div className="flex-1 flex flex-col lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start">
          {/* Primary Column: Faithful Stitch Page Content */}
          <div className="flex-1 flex flex-col gap-4 lg:col-span-5">
            {children}
          </div>

          {/* Secondary Desktop Column: Synced Live Venue Schematic & Updates */}
          <div className="lg:col-span-7">
            <VenueSchematic />
          </div>
        </div>
      </main>
    </div>
  );
}
