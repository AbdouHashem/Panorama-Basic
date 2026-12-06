import { ExternalLink } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { contentAr, SHOW_ROOMS_SECTION } from '../data/content.ar';
import { ResortLogo } from './ResortLogo';

export function Footer() {
  const { settings } = useSiteData();
  const visibleLinks = contentAr.nav.links.filter(
    (link) =>
      (SHOW_ROOMS_SECTION || link.id !== 'rooms') &&
      (settings.eventsSection.showEvents || link.id !== 'events'),
  );

  return (
    <footer className="bg-[var(--navy)] text-[var(--white)] py-12 sm:py-14">
      <div className="container-resort">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-white/15">
          <div className="flex flex-col gap-3">
            <a
              href="#top"
              className="inline-flex items-center w-fit"
              aria-label={contentAr.brand.nameAr}
            >
              <ResortLogo variant="white" iconOnly className="h-10 w-10" />
            </a>
            <p className="text-[15px] text-[#DCE5F3]">
              {contentAr.brand.taglineFooter}
            </p>
          </div>

          <nav aria-label="روابط التذييل" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {visibleLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="text-[15px] text-[#EAF2FB] hover:text-[var(--white)] hover:underline py-2 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="https://www.facebook.com/new.panorama.resort"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[15px] text-[#EAF2FB] hover:text-[var(--white)] hover:underline min-h-[44px] w-fit whitespace-nowrap"
          >
            <span>Facebook</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[14px] text-[#DCE5F3]">
          <p className="m-0">{contentAr.brand.copyright}</p>
          <p className="m-0">طريق إبشواي السياحي · بحيرة قارون · الفيوم</p>
        </div>
      </div>
    </footer>
  );
}
