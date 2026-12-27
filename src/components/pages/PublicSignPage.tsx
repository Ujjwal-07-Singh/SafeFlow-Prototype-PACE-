import { ArrowRight, MessageSquareText, Home } from 'lucide-react';
import { usePace } from '../../context/PaceContext';

export function PublicSignPage() {
  const { lang, setLang, activeExit, phone, guardStatus, setPage } = usePace();
  const isHi = lang === 'hi';
  const isBackup = activeExit === 'Backup Exit C';
  const exitLetter = isBackup ? 'C' : 'B';

  const signHead = isHi
    ? `गेट ${exitLetter} से जाएँ`
    : `USE EXIT ${exitLetter}`;

  const signSub = isHi
    ? guardStatus === 'resolved'
      ? 'रास्ता खुला है · आराम से चलें'
      : isBackup
      ? 'गेट B बंद है · शांति से चलें'
      : 'आगे भीड़ है · शांति से चलें'
    : guardStatus === 'resolved'
    ? 'Flow steady · Walk calmly'
    : isBackup
    ? 'Exit B blocked · Walk calmly'
    : 'North Stairs busy · Walk calmly';

  const smsBody = isHi
    ? `P.A.C.E. सूचना: ${
        isBackup ? 'गेट B बंद है।' : 'उत्तरी सीढ़ियों पर भीड़ बढ़ रही है।'
      } कृपया शांति से गेट ${exitLetter} की ओर जाएँ।`
    : `P.A.C.E. Alert: ${
        isBackup ? 'Exit B is blocked right now.' : 'North Stairs are getting tight.'
      } Please walk calmly to ${activeExit} (2 mins).`;

  return (
    <div className="flex flex-col gap-4 flex-1">
      {/* Language Toggle */}
      <div
        role="tablist"
        aria-label="Sign and SMS language"
        className="grid grid-cols-2 gap-1 p-1 rounded-md bg-light-surface-container border border-light-outline-variant"
      >
        <button
          type="button"
          role="tab"
          aria-selected={!isHi}
          onClick={() => setLang('en')}
          className={`min-h-[42px] py-1.5 rounded font-label text-xs font-semibold text-center cursor-pointer transition-colors ${
            !isHi
              ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
              : 'text-light-on-surface-variant border border-transparent hover:text-light-on-surface'
          }`}
        >
          English
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={isHi}
          onClick={() => setLang('hi')}
          className={`min-h-[42px] py-1.5 rounded font-devanagari text-xs font-semibold text-center cursor-pointer transition-colors ${
            isHi
              ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
              : 'text-light-on-surface-variant border border-transparent hover:text-light-on-surface'
          }`}
        >
          हिन्दी
        </button>
      </div>

      {/* High-Contrast Overhead Sign Card */}
      <section className="rounded-md bg-light-inverse-surface text-light-inverse-on-surface p-6 flex flex-col gap-5">
        <div className="flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded bg-zone-safe text-on-zone-safe font-label text-xs font-semibold">
            Overhead Sign
          </span>
          <span className="font-mono text-xs font-medium text-light-inverse-primary">
            P.A.C.E.
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="w-14 h-14 rounded-md bg-zone-safe text-on-zone-safe flex items-center justify-center shrink-0">
            <ArrowRight className="w-8 h-8" aria-hidden="true" />
          </span>
          <div className={isHi ? 'font-devanagari' : ''}>
            <h2 className="font-display text-[28px] leading-8 font-bold tracking-tight text-light-inverse-on-surface">
              {signHead}
            </h2>
            <p className="font-body text-sm text-light-inverse-primary mt-1">
              {signSub}
            </p>
          </div>
        </div>
      </section>

      {/* Attendee Phone SMS Card */}
      <section className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded bg-light-secondary text-light-on-secondary flex items-center justify-center shrink-0">
              <MessageSquareText className="w-[18px] h-[18px]" aria-hidden="true" />
            </span>
            <p className="font-title text-base font-semibold text-light-on-surface">
              Attendee Phone SMS
            </p>
          </div>
          {phone && (
            <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
              {phone}
            </span>
          )}
        </div>

        <div className="rounded bg-light-surface-container-low border border-light-outline-variant p-4">
          <p className={`font-body text-sm text-light-on-surface leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
            {smsBody}
          </p>
        </div>
      </section>

      {/* Restart Flow */}
      <div className="mt-auto pt-2">
        <button
          type="button"
          onClick={() => setPage(1)}
          className="w-full min-h-[48px] py-3 px-4 rounded-md bg-light-primary text-light-on-primary font-label text-sm font-semibold flex items-center justify-center gap-2 hover:bg-light-primary-container transition-colors cursor-pointer"
        >
          <Home className="w-[18px] h-[18px]" aria-hidden="true" />
          <span>Back to Start (Page 1)</span>
        </button>
      </div>
    </div>
  );
}
