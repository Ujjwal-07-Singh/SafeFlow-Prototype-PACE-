import { useState, FormEvent } from 'react';
import { Phone, Search, ArrowRight, HeartPulse, Footprints, Signpost, ChevronRight } from 'lucide-react';
import { usePace } from '../../context/PaceContext';
import { GROUP_SIZES } from '../../types/pace';

export function SearchStartPage() {
  const { lang, phone, groupSize, searchedPlace, registerVisitor, setPage } = usePace();
  const [phoneInput, setPhoneInput] = useState(phone);
  const [placeInput, setPlaceInput] = useState(searchedPlace === 'City Square' ? '' : searchedPlace);
  const [localGroup, setLocalGroup] = useState(groupSize);
  const isHi = lang === 'hi';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    registerVisitor(placeInput || 'City Square', phoneInput, localGroup);
  };

  return (
    <div className={`flex flex-col gap-5 ${isHi ? 'font-devanagari' : ''}`}>
      {/* Visitor Register & Search Card */}
      <form
        onSubmit={handleSubmit}
        className="rounded-md bg-light-surface-container-lowest border-2 border-light-primary p-5 flex flex-col gap-4"
      >
        <div>
          <p className="font-label text-xs font-semibold text-light-primary">
            {isHi ? '1. तुरंत रजिस्टर करें' : '1. Quick Register'}
          </p>
          <h2 className="font-headline text-xl font-semibold text-light-on-surface mt-1">
            {isHi ? 'जुड़ें और भीड़ देखें' : 'Join & Check Crowd'}
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          <div className="relative">
            <label htmlFor="user-phone" className="sr-only">
              {isHi ? 'फ़ोन नंबर' : 'Phone number'}
            </label>
            <Phone
              className="w-[18px] h-[18px] text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="user-phone"
              type="tel"
              inputMode="numeric"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              placeholder={isHi ? 'फ़ोन नंबर दर्ज करें...' : 'Enter phone number...'}
              autoComplete="tel"
              className="w-full min-h-[44px] pl-10 pr-3 py-2 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-sm focus:outline-none focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary"
            />
          </div>

          <div>
            <p className="font-label text-xs font-semibold text-light-on-surface-variant mb-1.5">
              {isHi ? 'आपके साथ कितने लोग हैं?' : 'How many people with you?'}
            </p>
            <div className="grid grid-cols-4 gap-1.5" role="group" aria-label="Group size">
              {GROUP_SIZES.map((g) => {
                const selected = localGroup === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setLocalGroup(g.id)}
                    className={`min-h-[44px] py-2 rounded font-label text-xs font-semibold text-center tabular-nums cursor-pointer transition-colors ${
                      selected
                        ? 'bg-light-primary text-light-on-primary border border-light-primary'
                        : 'bg-light-surface-container border border-light-outline-variant text-light-on-surface hover:border-light-primary'
                    }`}
                  >
                    {g.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-light-outline-variant">
            <label
              htmlFor="place-input"
              className="block font-label text-xs font-semibold text-light-primary mb-1.5"
            >
              {isHi ? '2. आप कहाँ जाना चाहते हैं?' : '2. Where do you want to go?'}
            </label>
            <div className="relative">
              <Search
                className="w-[18px] h-[18px] text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="place-input"
                type="text"
                value={placeInput}
                onChange={(e) => setPlaceInput(e.target.value)}
                placeholder={isHi ? 'कोई भी जगह लिखें...' : 'Enter any place or area...'}
                autoComplete="off"
                className="w-full min-h-[44px] pl-10 pr-3 py-2 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-sm focus:outline-none focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] py-2.5 px-4 rounded-md bg-light-primary text-light-on-primary font-label text-sm font-semibold flex items-center justify-center gap-2 hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            <span>{isHi ? 'रजिस्टर करें और भीड़ देखें' : 'Register & Check Crowd'}</span>
            <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>
      </form>

      {/* Staff & Operations Shortcuts */}
      <section className="flex flex-col gap-2.5">
        <h3 className="font-label text-xs font-semibold text-light-on-surface-variant">
          {isHi ? 'स्टाफ और गार्ड के लिए' : 'For Venue Staff & Guards'}
        </h3>

        <button
          type="button"
          onClick={() => setPage(5)}
          className="w-full text-left rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-3.5 min-h-[64px] flex items-center justify-between gap-3 hover:border-light-primary transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded bg-light-surface-container text-light-primary flex items-center justify-center shrink-0">
              <HeartPulse className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-title text-base font-semibold text-light-on-surface truncate">
                Staff Crowd Monitor
              </p>
              <p className="font-body text-xs text-light-on-surface-variant">
                Check busy zones &amp; open exits
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-light-on-surface-variant shrink-0" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => setPage(6)}
          className="w-full text-left rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-3.5 min-h-[64px] flex items-center justify-between gap-3 hover:border-light-primary transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded bg-zone-critical-container text-on-zone-critical-container flex items-center justify-center shrink-0">
              <Footprints className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-title text-base font-semibold text-light-on-surface truncate">
                Guard Dispatch &amp; Alerts
              </p>
              <p className="font-body text-xs text-light-on-surface-variant">
                Respond &amp; handle blocked exits
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-light-on-surface-variant shrink-0" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => setPage(7)}
          className="w-full text-left rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-3.5 min-h-[64px] flex items-center justify-between gap-3 hover:border-light-primary transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded bg-zone-safe-container text-on-zone-safe-container flex items-center justify-center shrink-0">
              <Signpost className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-title text-base font-semibold text-light-on-surface truncate">
                Public Sign &amp; SMS
              </p>
              <p className="font-body text-xs text-light-on-surface-variant">
                English &amp; हिन्दी crowd guidance
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-light-on-surface-variant shrink-0" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}
