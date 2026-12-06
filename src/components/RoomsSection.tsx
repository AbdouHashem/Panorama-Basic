import { ArrowLeft } from 'lucide-react';
import { contentAr } from '../data/content.ar';
import { Reveal } from './Reveal';

export function RoomsSection() {
  const focusBookingBar = () => {
    const input = document.getElementById('check-in-input');
    if (input) {
      setTimeout(() => input.focus({ preventScroll: true }), 350);
    }
  };

  return (
    <section id="rooms" className="section-pad bg-[var(--sky-pale)]">
      <div className="container-resort">
        <Reveal className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="mb-3">{contentAr.rooms.title}</h2>
          <p className="text-[18px] text-[var(--ink)]">{contentAr.rooms.subCopy}</p>
          <p className="mt-2 text-[14px] text-[var(--ink-soft)]">
            {contentAr.rooms.balconyConfirmationNote}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contentAr.rooms.items.map((room, index) => (
            <Reveal key={room.id} delayMs={index * 60}>
              <article
                className="h-full bg-[var(--white)] rounded-[16px] border border-[var(--line)] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1"
                style={{ boxShadow: 'var(--shadow-soft)' }}
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-[var(--sky-pale)]">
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
                <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <h3 className="text-[19px] font-bold text-[var(--navy)] mb-2">
                      {room.title}
                    </h3>
                    <p className="text-[14px] text-[var(--ink-soft)] leading-relaxed">
                      {room.balconyNote}
                      <span aria-hidden="true"> · </span>
                      <span>{room.meta}</span>
                    </p>
                  </div>
                  <a
                    href="#booking-bar"
                    onClick={focusBookingBar}
                    className="inline-flex items-center gap-2 min-h-[44px] text-[15px] font-medium text-[var(--dome-blue)] hover:underline w-fit"
                  >
                    <span>{contentAr.rooms.bookLinkLabel}</span>
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Secondary Breakfast Highlight */}
        <Reveal delayMs={120} className="mt-10 sm:mt-14">
          <div
            className="bg-[var(--white)] rounded-[16px] border border-[var(--line)] overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch"
            style={{ boxShadow: 'var(--shadow-soft)' }}
          >
            <div className="md:col-span-5 aspect-[4/5] md:aspect-auto md:min-h-[420px] bg-[var(--sand)] overflow-hidden">
              <img
                src={contentAr.rooms.breakfastHighlight.image}
                alt={contentAr.rooms.breakfastHighlight.alt}
                width={1080}
                height={1350}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[50%_55%]"
              />
            </div>
            <div className="md:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center gap-5">
              <h3 className="text-[24px] sm:text-[30px] font-bold text-[var(--navy)]">
                {contentAr.rooms.breakfastHighlight.line}
              </h3>
              <p className="text-[17px] text-[var(--ink-soft)] max-w-[46ch]">
                {contentAr.rooms.breakfastHighlight.subLine}
              </p>
              <div className="pt-1">
                <a
                  href="#booking-bar"
                  onClick={focusBookingBar}
                  className="inline-flex items-center justify-center h-12 px-7 rounded-full border border-[var(--dome-blue)] text-[var(--dome-blue)] hover:bg-[var(--sky-pale)] text-[15px] font-medium whitespace-nowrap transition-colors duration-150"
                >
                  {contentAr.rooms.breakfastHighlight.ctaLabel}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
