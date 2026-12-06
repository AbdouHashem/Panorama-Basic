import { useRef, useState, type FormEvent } from 'react';
import { ExternalLink, Users } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { contentAr } from '../data/content.ar';
import { Reveal } from './Reveal';

export function HallsSection() {
  const { settings, buildWhatsAppLink, addRegistration } = useSiteData();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState<string>(contentAr.halls.form.eventTypes[0]);
  const [eventDate, setEventDate] = useState('');
  const [guests, setGuests] = useState('');
  const [preferredHall, setPreferredHall] = useState<string>(contentAr.halls.form.hallOptions[0]);
  const [error, setError] = useState('');
  const [readyUrl, setReadyUrl] = useState('');
  const hiddenLinkRef = useRef<HTMLAnchorElement>(null);

  const selectHallAndScroll = (hallValue: string) => {
    setPreferredHall(hallValue);
    const formEl = document.getElementById('hall-quote-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const nameInput = document.getElementById('hall-name-input');
    if (nameInput) {
      setTimeout(() => nameInput.focus({ preventScroll: true }), 400);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    const cleanName = name.trim();
    const cleanPhone = phone.trim();

    if (!cleanName || !cleanPhone) {
      setError(contentAr.halls.form.errorRequired);
      return;
    }

    const digitsOnly = cleanPhone.replace(/[\s\-()+]/g, '');
    if (!/^\d{8,15}$/.test(digitsOnly)) {
      setError(contentAr.halls.form.errorPhone);
      return;
    }

    const message = [
      'أهلاً، أرغب في طلب عرض سعر لقاعات المناسبات في نيو بانوراما ريزورت:',
      `الاسم: ${cleanName}`,
      `رقم الموبايل: ${cleanPhone}`,
      `نوع المناسبة: ${eventType}`,
      `التاريخ المتوقع: ${eventDate || 'غير محدد بعد'}`,
      `عدد الضيوف: ${guests || 'غير محدد بعد'}`,
      `القاعة المفضلة: ${preferredHall}`,
    ].join('\n');

    const url = buildWhatsAppLink(message);
    setReadyUrl(url);

    addRegistration({
      type: 'hall',
      customerName: cleanName,
      phone: cleanPhone,
      title: `${preferredHall} · ${eventType}`,
      details: `${guests || 'عدد غير محدد'} ضيف · ${eventDate || 'تاريخ غير محدد'}`,
    });

    if (hiddenLinkRef.current) {
      hiddenLinkRef.current.href = url;
      hiddenLinkRef.current.click();
    }
  };

  return (
    <section id="halls" className="section-pad bg-[var(--white)]">
      <div className="container-resort">
        <Reveal className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="mb-3 arabic-display">{settings.halls.title}</h2>
          <p className="text-[18px] text-[var(--ink-soft)]">{settings.halls.text}</p>
        </Reveal>

        {/* Three Hall Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 sm:mb-16">
          {settings.halls.items.map((hall, index) => (
            <Reveal key={hall.id} delayMs={index * 60}>
              <article
                className="h-full bg-[var(--white)] rounded-[16px] border border-[var(--line)] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1"
                style={{ boxShadow: 'var(--shadow-soft)' }}
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-[var(--sky-pale)]">
                  <img
                    src={hall.image}
                    alt={hall.alt || hall.title}
                    width={1080}
                    height={1350}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: hall.objectPosition || '50% 55%' }}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div>
                    <h3 className="text-[22px] font-bold text-[var(--navy)] mb-2 arabic-display">
                      {hall.title}
                    </h3>
                    <p className="text-[15px] text-[var(--ink-soft)] leading-relaxed mb-3">
                      {hall.description}
                    </p>
                    <p className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--navy)] tabular-nums">
                      <Users className="w-4 h-4 text-[var(--dome-blue)] shrink-0" aria-hidden="true" />
                      <span>{hall.capacityLabel}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => selectHallAndScroll(hall.value)}
                    className="h-12 w-full rounded-full border border-[var(--dome-blue)] text-[var(--dome-blue)] hover:bg-[var(--sky-pale)] text-[15px] font-medium transition-colors duration-150 cursor-pointer"
                  >
                    {contentAr.halls.requestQuoteLabel}
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Quote Request Form */}
        <Reveal delayMs={90}>
          <div
            id="hall-quote-form"
            className="bg-[var(--sky-pale)] rounded-[16px] border border-[var(--line)] p-6 sm:p-10"
          >
            <div className="max-w-2xl mb-7">
              <h3 className="text-[24px] sm:text-[28px] font-bold text-[var(--navy)] mb-2 arabic-display">
                {contentAr.halls.form.title}
              </h3>
              <p className="text-[16px] text-[var(--ink-soft)]">
                {contentAr.halls.form.subtitle}
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
            >
              <div className="flex flex-col gap-1.5">
                <label htmlFor="hall-name-input" className="text-[14px] font-medium text-[var(--navy)]">
                  {contentAr.halls.form.nameLabel}
                </label>
                <input
                  id="hall-name-input"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError('');
                  }}
                  placeholder={contentAr.halls.form.namePlaceholder}
                  required
                  className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--white)] px-4 text-[15px] text-[var(--ink)]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="hall-phone-input" className="text-[14px] font-medium text-[var(--navy)]">
                  {contentAr.halls.form.phoneLabel}
                </label>
                <input
                  id="hall-phone-input"
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setError('');
                  }}
                  placeholder={contentAr.halls.form.phonePlaceholder}
                  required
                  className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--white)] px-4 text-[15px] text-[var(--ink)] text-end tabular-nums"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="hall-event-type" className="text-[14px] font-medium text-[var(--navy)]">
                  {contentAr.halls.form.eventTypeLabel}
                </label>
                <select
                  id="hall-event-type"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--white)] px-4 text-[15px] text-[var(--ink)]"
                >
                  {contentAr.halls.form.eventTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="hall-date-input" className="text-[14px] font-medium text-[var(--navy)]">
                  {contentAr.halls.form.dateLabel}
                </label>
                <input
                  id="hall-date-input"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--white)] px-4 text-[15px] text-[var(--ink)] tabular-nums"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="hall-guests-input" className="text-[14px] font-medium text-[var(--navy)]">
                  {contentAr.halls.form.guestsLabel}
                </label>
                <input
                  id="hall-guests-input"
                  type="number"
                  min={10}
                  max={2000}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  placeholder={contentAr.halls.form.guestsPlaceholder}
                  className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--white)] px-4 text-[15px] text-[var(--ink)] tabular-nums"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="hall-preferred-select" className="text-[14px] font-medium text-[var(--navy)]">
                  {contentAr.halls.form.hallLabel}
                </label>
                <select
                  id="hall-preferred-select"
                  value={preferredHall}
                  onChange={(e) => setPreferredHall(e.target.value)}
                  className="h-12 w-full rounded-[12px] border border-[var(--line)] bg-[var(--white)] px-4 text-[15px] text-[var(--ink)]"
                >
                  {contentAr.halls.form.hallOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2 lg:col-span-3 pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="h-12 px-8 rounded-full bg-[var(--dome-blue)] hover:bg-[var(--dome-blue-hover)] text-[var(--white)] text-[15px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer"
                >
                  {contentAr.halls.form.submitLabel}
                </button>
                <p className="text-[13px] text-[var(--ink-soft)]">
                  {contentAr.hero.bookingBar.phoneNotice}
                </p>
              </div>
            </form>

            <a
              ref={hiddenLinkRef}
              href={readyUrl || '#hall-quote-form'}
              target="_blank"
              rel="noopener noreferrer"
              className="sr-only"
              tabIndex={-1}
              aria-hidden="true"
            >
              WhatsApp
            </a>

            {error && (
              <p role="alert" className="mt-4 text-[14px] font-medium text-[#B42318]">
                {error}
              </p>
            )}

            {readyUrl && !error && (
              <div className="mt-5 pt-5 border-t border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-[15px] font-medium text-[var(--navy)]">
                  {contentAr.halls.form.readyTitle}
                </p>
                <a
                  href={readyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-[var(--white)] border border-[var(--dome-blue)] text-[var(--dome-blue)] hover:bg-[#dfe9f7] text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>{contentAr.halls.form.readyCta}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
