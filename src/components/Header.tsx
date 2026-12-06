import { useEffect, useState } from 'react';
import { Menu, SlidersHorizontal, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { contentAr, SHOW_ROOMS_SECTION } from '../data/content.ar';
import { ResortLogo } from './ResortLogo';

interface HeaderProps {
  onOpenAdmin: () => void;
}

export function Header({ onOpenAdmin }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { settings } = useSiteData();

  const visibleLinks = contentAr.nav.links.filter(
    (link) =>
      (SHOW_ROOMS_SECTION || link.id !== 'rooms') &&
      (settings.eventsSection.showEvents || link.id !== 'events'),
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 bg-[var(--white)] transition-colors duration-200 ${
        scrolled ? 'border-b border-[var(--line)]' : 'border-b border-transparent'
      }`}
    >
      <div className="container-resort h-[72px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand SVG Icon */}
        <a
          href="#top"
          className="shrink-0 inline-flex items-center min-h-[44px]"
          aria-label={contentAr.brand.nameAr}
        >
          <ResortLogo variant="navy" iconOnly className="h-10 w-10 sm:h-11 sm:w-11" />
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden lg:flex items-center gap-6 text-[15px] font-medium text-[var(--ink)]"
        >
          {visibleLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-2 border-b-2 border-transparent hover:border-[var(--dome-blue)] hover:text-[var(--dome-blue)] transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Admin Dashboard Trigger, Primary CTA & Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-full border border-[var(--line)] text-[var(--navy)] hover:bg-[var(--sky-pale)] text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4 text-[var(--dome-blue)]" aria-hidden="true" />
            <span>لوحة التحكم</span>
          </button>

          <a
            href={contentAr.nav.ctaHref}
            className="hidden sm:inline-flex items-center justify-center h-12 px-7 rounded-full bg-[var(--dome-blue)] hover:bg-[var(--dome-blue-hover)] text-[var(--white)] text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150"
          >
            {contentAr.nav.ctaLabel}
          </a>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--line)] text-[var(--navy)] hover:bg-[var(--sky-pale)] transition-colors duration-150"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? contentAr.nav.menuCloseLabel : contentAr.nav.menuOpenLabel}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="قائمة الجوال"
          className="lg:hidden bg-[var(--white)] border-t border-[var(--line)] px-5 py-4"
        >
          <ul className="flex flex-col gap-1">
            {visibleLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center min-h-[44px] px-3 rounded-[12px] text-[16px] font-medium text-[var(--ink)] hover:bg-[var(--sky-pale)] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenAdmin();
                }}
                className="flex items-center justify-center gap-2 h-12 w-full rounded-full border border-[var(--line)] text-[var(--navy)] hover:bg-[var(--sky-pale)] text-[15px] font-medium transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 text-[var(--dome-blue)]" aria-hidden="true" />
                <span>لوحة التحكم</span>
              </button>
              <a
                href={contentAr.nav.ctaHref}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center h-12 w-full rounded-full bg-[var(--dome-blue)] hover:bg-[var(--dome-blue-hover)] text-[var(--white)] text-[16px] font-medium transition-colors"
              >
                {contentAr.nav.ctaLabel}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
