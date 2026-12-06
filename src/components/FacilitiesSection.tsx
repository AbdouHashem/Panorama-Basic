import { Baby, Sparkles, Sun, Umbrella, Utensils, Waves } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { contentAr, type FacilityItem } from '../data/content.ar';
import { Reveal } from './Reveal';

function FacilityIcon({ name }: { name: FacilityItem['icon'] }) {
  const iconClass = 'w-5 h-5 text-[var(--dome-blue)]';
  switch (name) {
    case 'waves':
      return <Waves className={iconClass} aria-hidden="true" />;
    case 'baby':
      return <Baby className={iconClass} aria-hidden="true" />;
    case 'umbrella':
      return <Umbrella className={iconClass} aria-hidden="true" />;
    case 'utensils':
      return <Utensils className={iconClass} aria-hidden="true" />;
    case 'sun':
      return <Sun className={iconClass} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
  }
}

export function FacilitiesSection() {
  const { settings } = useSiteData();

  return (
    <section id="facilities" className="section-pad bg-[var(--white)]">
      <div className="container-resort">
        <Reveal className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="mb-3 arabic-display">{settings.facilities.title}</h2>
          <p className="text-[18px] text-[var(--ink-soft)]">
            {settings.facilities.subtitle}
          </p>
        </Reveal>

        {/* 6 Facility Items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-12">
          {contentAr.facilities.items.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 60}>
              <div className="h-full rounded-[16px] border border-[var(--line)] bg-[var(--white)] p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-[12px] bg-[var(--sky-pale)] flex items-center justify-center shrink-0">
                  <FacilityIcon name={item.icon} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[18px] font-bold text-[var(--navy)] leading-snug arabic-display">
                    {item.label}
                  </h3>
                  <p className="mt-1 text-[14px] text-[var(--ink-soft)]">
                    {item.statusNote}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Visual Showcase: pool-wide, family-1, and kids area */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {settings.facilities.images.map((img, idx) => (
            <Reveal key={img.id} delayMs={idx * 60}>
              <figure className="m-0">
                <div className="aspect-square w-full overflow-hidden rounded-[14px] bg-[var(--sky-pale)]">
                  <img
                    src={img.src}
                    alt={img.alt}
                    width={1080}
                    height={img.id === 'pool' ? 1080 : 1350}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${
                      img.id === 'pool'
                        ? 'object-[50%_62%]'
                        : img.id === 'family'
                          ? 'object-[50%_48%]'
                          : 'object-[50%_58%]'
                    }`}
                  />
                </div>
                <figcaption className="mt-3 text-[14px] text-[var(--ink-soft)]">
                  {img.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
