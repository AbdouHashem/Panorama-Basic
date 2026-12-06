import { Clock } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { Reveal } from './Reveal';

export function EventsSection() {
  const { settings } = useSiteData();

  if (!settings.eventsSection.showEvents) {
    return null;
  }

  return (
    <section id="events" className="section-pad bg-[var(--sky-pale)]">
      <div className="container-resort">
        <Reveal className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="mb-3 arabic-display">{settings.eventsSection.title}</h2>
          <p className="text-[17px] text-[var(--ink-soft)]">{settings.eventsSection.subtitle}</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {settings.eventsSection.items.map((eventItem, index) => (
            <Reveal key={eventItem.id} delayMs={index * 60}>
              <article
                className="h-full bg-[var(--white)] rounded-[16px] border border-[var(--line)] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1"
                style={{ boxShadow: 'var(--shadow-soft)' }}
              >
                <div className="aspect-square w-full overflow-hidden bg-[var(--sky-pale)]">
                  <img
                    src={eventItem.image}
                    alt={eventItem.alt}
                    width={1080}
                    height={1080}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: eventItem.objectPosition || '50% 54%' }}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col gap-2">
                  <p className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--dome-blue)] tabular-nums">
                    <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{eventItem.dateLabel}</span>
                  </p>
                  <h3 className="text-[20px] font-bold text-[var(--navy)] arabic-display">
                    {eventItem.title}
                  </h3>
                  <p className="text-[15px] text-[var(--ink-soft)] leading-relaxed">
                    {eventItem.summary}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
