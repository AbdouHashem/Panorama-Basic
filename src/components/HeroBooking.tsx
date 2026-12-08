import { useMemo, useState, type FormEvent } from 'react';
import {
  BedDouble,
  CalendarDays,
  Coffee,
  ExternalLink,
  Sun,
  Tv,
  Users,
  Utensils,
  Wifi,
  Wind,
  X,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { contentAr, type SearchRoomOption } from '../data/content.ar';

function toIsoDate(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}

function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diffMs = end.getTime() - start.getTime();
  return Math.max(1, Math.round(diffMs / (1000 * 60 * 60 * 24)));
}

function AmenityIcon({ id }: { id: SearchRoomOption['amenities'][number]['id'] }) {
  const cls = 'w-4 h-4 text-[var(--dome-blue)] shrink-0';
  switch (id) {
    case 'ac':
      return <Wind className={cls} aria-hidden="true" />;
    case 'wifi':
      return <Wifi className={cls} aria-hidden="true" />;
    case 'meals':
      return <Utensils className={cls} aria-hidden="true" />;
    case 'balcony':
      return <Sun className={cls} aria-hidden="true" />;
    case 'tv':
      return <Tv className={cls} aria-hidden="true" />;
    case 'coffee':
      return <Coffee className={cls} aria-hidden="true" />;
  }
}

interface ActiveSearch {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  nights: number;
}

export function HeroBooking() {
  const { settings, buildWhatsAppLink, addRegistration } = useSiteData();
  const todayIso = useMemo(() => toIsoDate(0), []);
  const [checkIn, setCheckIn] = useState(() => toIsoDate(1));
  const [checkOut, setCheckOut] = useState(() => toIsoDate(3));
  const [adults, setAdults] = useState('2');
  const [children, setChildren] = useState('0');
  const [error, setError] = useState('');
  const [searchState, setSearchState] = useState<ActiveSearch | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!checkIn || !checkOut) {
      setError(contentAr.hero.bookingBar.errorMissingDates);
      return;
    }
    if (checkOut <= checkIn) {
      setError(contentAr.hero.bookingBar.errorDateOrder);
      return;
    }

    const nights = calculateNights(checkIn, checkOut);
    setSearchState({
      checkIn,
      checkOut,
      adults: Number(adults),
      children: Number(children),
      nights,
    });
  };

  const matchedRooms = useMemo(() => {
    if (!searchState) return [];
    const exactMatches = settings.searchRooms.filter(
      (room) =>
        room.maxAdults >= searchState.adults &&
        room.maxChildren >= searchState.children,
    );
    if (exactMatches.length > 0) return exactMatches;
    // If guest count exceeds single-suite capacity, offer the largest suite first
    return settings.searchRooms.length > 0
      ? [settings.searchRooms[settings.searchRooms.length - 1]]
      : [];
  }, [searchState, settings.searchRooms]);

  const exceedsSingleRoom =
    searchState !== null &&
    !settings.searchRooms.some(
      (r) =>
        r.maxAdults >= searchState.adults &&
        r.maxChildren >= searchState.children,
    );

  const buildRoomWhatsAppUrl = (room: SearchRoomOption, search: ActiveSearch) => {
    const total = room.nightlyPrice * search.nights;
    const message = [
      'أهلاً، أرغب في حجز غرفة في نيو بانوراما ريزورت:',
      `نوع الغرفة: ${room.name}`,
      `نظام الإقامة: ${room.mealPlan}`,
      `تاريخ الوصول: ${search.checkIn}`,
      `تاريخ المغادرة: ${search.checkOut} (${search.nights} ليالي)`,
      `عدد البالغين: ${search.adults}`,
      `عدد الأطفال: ${search.children}`,
      `السعر الاسترشادي المعروض: ${total.toLocaleString('en-US')} ج.م`,
    ].join('\n');
    return buildWhatsAppLink(message);
  };

  return (
    <section id="top" className="relative bg-[var(--white)] pb-10">
      {/* Full-width Hero Visual */}
      <div className="relative w-full h-[500px] sm:h-[560px] lg:h-[620px] overflow-hidden bg-[var(--navy)]">
        <img
          src={settings.hero.image}
          alt={contentAr.hero.imageAlt}
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[50%_55%] -scale-x-100"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(27, 43, 102, 0.48) 0%, rgba(27, 43, 102, 0.68) 100%)',
          }}
        />

        <div className="absolute inset-0 flex items-center">
          <div className="container-resort pb-16 sm:pb-20">
            <div className="max-w-2xl">
              <h1 className="text-[var(--white)] mb-4 arabic-display">
                {settings.hero.headline}
              </h1>
              <p className="text-[18px] sm:text-[21px] text-[#EAF2FB] font-normal leading-relaxed max-w-[44ch]">
                {settings.hero.subheadline}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping White Booking Bar Card */}
      <div className="container-resort relative z-10 -mt-14 sm:-mt-16">
        <div
          id="booking-bar"
          className="bg-[var(--white)] rounded-[16px] border border-[var(--line)] p-5 sm:p-7"
          style={{ boxShadow: 'var(--shadow-soft)' }}
        >
          <form
            onSubmit={handleSubmit}
            aria-label={contentAr.hero.bookingBar.formLabel}
            noValidate
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
          >
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="check-in-input"
                className="text-[14px] font-medium text-[var(--navy)] inline-flex items-center gap-1.5"
              >
                <CalendarDays className="w-4 h-4 text-[var(--dome-blue)]" aria-hidden="true" />
                <span>{contentAr.hero.bookingBar.checkInLabel}</span>
              </label>
              <input
                id="check-in-input"
                type="date"
                min={todayIso}
                value={checkIn}
                onChange={(e) => {
                  setCheckIn(e.target.value);
                  setError('');
                }}
                required
                className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--white)] px-3.5 text-[15px] text-[var(--ink)] tabular-nums"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="check-out-input"
                className="text-[14px] font-medium text-[var(--navy)] inline-flex items-center gap-1.5"
              >
                <CalendarDays className="w-4 h-4 text-[var(--dome-blue)]" aria-hidden="true" />
                <span>{contentAr.hero.bookingBar.checkOutLabel}</span>
              </label>
              <input
                id="check-out-input"
                type="date"
                min={checkIn || todayIso}
                value={checkOut}
                onChange={(e) => {
                  setCheckOut(e.target.value);
                  setError('');
                }}
                required
                className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--white)] px-3.5 text-[15px] text-[var(--ink)] tabular-nums"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="adults-select"
                className="text-[14px] font-medium text-[var(--navy)] inline-flex items-center gap-1.5"
              >
                <Users className="w-4 h-4 text-[var(--dome-blue)]" aria-hidden="true" />
                <span>{contentAr.hero.bookingBar.adultsLabel}</span>
              </label>
              <select
                id="adults-select"
                value={adults}
                onChange={(e) => setAdults(e.target.value)}
                className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--white)] px-3.5 text-[15px] text-[var(--ink)] tabular-nums"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <option key={num} value={String(num)}>
                    {num}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="children-select"
                className="text-[14px] font-medium text-[var(--navy)] inline-flex items-center gap-1.5"
              >
                <Users className="w-4 h-4 text-[var(--dome-blue)]" aria-hidden="true" />
                <span>{contentAr.hero.bookingBar.childrenLabel}</span>
              </label>
              <select
                id="children-select"
                value={children}
                onChange={(e) => setChildren(e.target.value)}
                className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--white)] px-3.5 text-[15px] text-[var(--ink)] tabular-nums"
              >
                {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <option key={num} value={String(num)}>
                    {num}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <button
                type="submit"
                className="h-12 w-full rounded-full bg-[var(--dome-blue)] hover:bg-[var(--dome-blue-hover)] text-[var(--white)] text-[15px] font-medium px-6 whitespace-nowrap transition-colors duration-150 cursor-pointer"
              >
                {contentAr.hero.bookingBar.submitLabel}
              </button>
            </div>
          </form>

          {error && (
            <p role="alert" className="mt-3 text-[14px] font-medium text-[#B42318]">
              {error}
            </p>
          )}
        </div>

        {/* Interactive Room Search Results Journey */}
        {searchState && !error && (
          <div
            id="room-search-results"
            aria-live="polite"
            className="mt-6 bg-[var(--white)] rounded-[16px] border border-[var(--line)] p-5 sm:p-7"
            style={{ boxShadow: 'var(--shadow-soft)' }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[var(--line)]">
              <div>
                <h2 className="text-[22px] sm:text-[26px] font-bold text-[var(--navy)] arabic-display">
                  {contentAr.hero.bookingBar.resultsTitle}
                </h2>
                <p className="mt-1 text-[15px] text-[var(--ink-soft)] tabular-nums">
                  {searchState.nights} {searchState.nights === 1 ? 'ليلة' : 'ليالي'} ·{' '}
                  {searchState.adults} بالغين
                  {searchState.children > 0 ? ` · ${searchState.children} أطفال` : ''} · من{' '}
                  {searchState.checkIn} إلى {searchState.checkOut}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSearchState(null)}
                aria-label={contentAr.hero.bookingBar.closeResultsLabel}
                className="inline-flex items-center gap-2 h-11 px-4 rounded-full border border-[var(--line)] text-[var(--navy)] hover:bg-[var(--sky-pale)] text-[14px] font-medium w-fit transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>{contentAr.hero.bookingBar.closeResultsLabel}</span>
              </button>
            </div>

            {exceedsSingleRoom && (
              <p className="mt-4 text-[14px] text-[var(--ink-soft)]">
                {contentAr.hero.bookingBar.multiRoomHint}
              </p>
            )}

            <div className="mt-5 flex flex-col gap-5">
              {matchedRooms.map((room) => {
                const nightlyRate = room.nightlyPrice;
                const totalStay = nightlyRate * searchState.nights;
                const waUrl = buildRoomWhatsAppUrl(room, searchState);

                return (
                  <article
                    key={room.id}
                    className="rounded-[16px] border border-[var(--line)] bg-[var(--sky-pale)]/45 overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch"
                  >
                    <div className="md:col-span-4 lg:col-span-3 aspect-[4/5] md:aspect-auto md:min-h-[260px] bg-[var(--sky-pale)] overflow-hidden">
                      <img
                        src={room.image}
                        alt={room.alt}
                        width={1080}
                        height={1350}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        style={{ objectPosition: room.objectPosition || '50% 55%' }}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="md:col-span-8 lg:col-span-9 p-5 sm:p-6 flex flex-col lg:flex-row justify-between gap-6">
                      {/* Room Info & Features */}
                      <div className="flex-1 flex flex-col justify-between gap-4">
                        <div>
                          <h3 className="text-[21px] font-bold text-[var(--navy)] mb-1.5 arabic-display">
                            {room.name}
                          </h3>
                          <p className="text-[14px] text-[var(--ink-soft)] inline-flex flex-wrap items-center gap-2 tabular-nums">
                            <span className="inline-flex items-center gap-1.5">
                              <BedDouble className="w-4 h-4 text-[var(--dome-blue)]" aria-hidden="true" />
                              <span>{room.bedType}</span>
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{room.viewLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span>
                              حتى {room.maxAdults} بالغين و{room.maxChildren} أطفال
                            </span>
                          </p>
                        </div>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 m-0 p-0 list-none">
                          {room.amenities.map((amenity) => (
                            <li
                              key={amenity.id}
                              className="inline-flex items-center gap-2 text-[15px] text-[var(--navy)]"
                            >
                              <AmenityIcon id={amenity.id} />
                              <span>{amenity.label}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Price & WhatsApp Booking CTA */}
                      <div className="lg:w-[270px] shrink-0 pt-4 lg:pt-0 lg:ps-6 border-t lg:border-t-0 lg:border-s border-[var(--line)] flex flex-col justify-between gap-4">
                        <div>
                          <p className="text-[13px] font-medium text-[var(--ink-soft)]">
                            {contentAr.hero.bookingBar.perNightLabel}
                          </p>
                          <p className="text-[26px] font-bold text-[var(--navy)] tabular-nums leading-tight mt-0.5">
                            {nightlyRate.toLocaleString('en-US')} ج.م
                          </p>
                          <p className="mt-1.5 text-[14px] font-medium text-[var(--dome-blue)] tabular-nums">
                            {contentAr.hero.bookingBar.totalStayLabel} ({searchState.nights}{' '}
                            {searchState.nights === 1 ? 'ليلة' : 'ليالي'}):{' '}
                            {totalStay.toLocaleString('en-US')} ج.م
                          </p>
                          <p className="mt-1 text-[13px] text-[var(--ink-soft)]">
                            {room.mealPlan}
                          </p>
                        </div>

                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            addRegistration({
                              type: 'room',
                              customerName: 'زائر من الموقع',
                              phone: 'عبر واتساب',
                              title: room.name,
                              details: `${searchState.checkIn} إلى ${searchState.checkOut} · ${searchState.adults} بالغين${searchState.children > 0 ? ` و${searchState.children} أطفال` : ''}`,
                            })
                          }
                          className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-[var(--dome-blue)] hover:bg-[var(--dome-blue-hover)] text-[var(--white)] text-[15px] font-medium whitespace-nowrap transition-colors duration-150"
                        >
                          <span>{contentAr.hero.bookingBar.bookRoomLabel}</span>
                          <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="mt-4 text-[13px] text-[var(--ink-soft)]">
              {contentAr.hero.bookingBar.phoneNotice}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
