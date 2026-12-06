import { ExternalLink } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { contentAr } from '../data/content.ar';
import { Reveal } from './Reveal';

export function IslandSection() {
  const { settings, buildWhatsAppLink } = useSiteData();
  const islandWaUrl = buildWhatsAppLink(contentAr.island.whatsappMessage);

  return (
    <section id="island" className="section-pad bg-[var(--sand)]">
      <div className="container-resort">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <h2 className="mb-3 arabic-display">{settings.island.title}</h2>
            <p className="text-[18px] text-[var(--ink)] leading-[1.8]">
              {settings.island.text}
            </p>
            <p className="mt-2 text-[14px] text-[var(--ink-soft)]">
              {settings.island.pendingMeta}
            </p>
          </div>
          <div className="shrink-0">
            <a
              href={islandWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-[var(--dome-blue)] hover:bg-[var(--dome-blue-hover)] text-[var(--white)] text-[15px] font-medium whitespace-nowrap transition-colors duration-150"
            >
              <span>{contentAr.island.ctaLabel}</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {settings.island.photos.map((photo, index) => (
            <Reveal key={photo.id} delayMs={index * 60}>
              <div
                className="aspect-[4/5] w-full overflow-hidden rounded-[16px] bg-[var(--white)] border border-[var(--line)]"
                style={{ boxShadow: 'var(--shadow-soft)' }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={1080}
                  height={1350}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: photo.objectPosition || '50% 55%' }}
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
