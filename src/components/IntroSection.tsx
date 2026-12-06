import { useSiteData } from '../context/SiteDataContext';
import { contentAr, SHOW_ROOMS_SECTION } from '../data/content.ar';
import { Reveal } from './Reveal';

export function IntroSection() {
  const { settings } = useSiteData();

  return (
    <section
      id="intro"
      className={`section-pad ${SHOW_ROOMS_SECTION ? 'bg-[var(--white)]' : 'bg-[var(--sky-pale)]'}`}
    >
      <div className="container-resort">
        <Reveal className="max-w-3xl mx-auto text-center">
          <h2 className="mb-5 arabic-display">{settings.intro.title}</h2>
          <p className="text-[18px] sm:text-[19px] text-[var(--ink-soft)] leading-[1.85]">
            {settings.intro.text}
          </p>

          {/* Trust strip intentionally hidden until client confirms verified figures and source */}
          {contentAr.intro.trustStrip.enabled && (
            <div className="mt-8 pt-6 border-t border-[var(--line)] flex flex-wrap items-center justify-center gap-4 text-[15px] text-[var(--ink-soft)] tabular-nums">
              <span>{contentAr.intro.trustStrip.rating}</span>
              <span aria-hidden="true">·</span>
              <span>{contentAr.intro.trustStrip.reviewsCount}</span>
              <span aria-hidden="true">·</span>
              <span>{contentAr.intro.trustStrip.source}</span>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
