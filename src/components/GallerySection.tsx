import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { contentAr } from '../data/content.ar';
import { Reveal } from './Reveal';

export function GallerySection() {
  const { settings } = useSiteData();
  const photos = settings.gallerySection.photos;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const safeIndex = selectedIndex < photos.length ? selectedIndex : 0;
  const currentPhoto = photos[safeIndex];

  const handleGalleryPrev = () => {
    if (photos.length === 0) return;
    setSelectedIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleGalleryNext = () => {
    if (photos.length === 0) return;
    setSelectedIndex((prev) => (prev + 1) % photos.length);
  };

  const openLightbox = (index: number, triggerEl: HTMLButtonElement) => {
    openerRef.current = triggerEl;
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    if (openerRef.current) {
      openerRef.current.focus();
      openerRef.current = null;
    }
  }, []);

  const showLightboxNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null || photos.length === 0 ? null : (prev + 1) % photos.length));
  }, [photos.length]);

  const showLightboxPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null || photos.length === 0 ? null : (prev - 1 + photos.length) % photos.length,
    );
  }, [photos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    closeBtnRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        showLightboxNext();
      } else if (e.key === 'ArrowRight') {
        showLightboxPrev();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showLightboxNext, showLightboxPrev]);

  if (!currentPhoto) {
    return null;
  }

  const activeLightboxPhoto = lightboxIndex !== null ? photos[lightboxIndex] : null;

  return (
    <section id="gallery" className="section-pad bg-[var(--white)]">
      <div className="container-resort">
        <Reveal className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="mb-3 arabic-display">{settings.gallerySection.title}</h2>
          <p className="text-[18px] text-[var(--ink-soft)]">{settings.gallerySection.subtitle}</p>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Active Gallery Frame with Arrows and Zoom Icon on Photo */}
            <div className="lg:col-span-5">
              <div
                className="relative rounded-[16px] border border-[var(--line)] bg-[var(--sky-pale)] overflow-hidden"
                style={{ boxShadow: 'var(--shadow-soft)' }}
              >
                <button
                  type="button"
                  onClick={(e) => openLightbox(selectedIndex, e.currentTarget)}
                  aria-label={`${contentAr.gallery.zoomLabel}: ${currentPhoto.caption}`}
                  className="block w-full aspect-[4/5] overflow-hidden cursor-zoom-in"
                >
                  <img
                    src={currentPhoto.src}
                    alt={currentPhoto.alt}
                    width={1080}
                    height={1350}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: currentPhoto.objectPosition || '50% 55%' }}
                    className="w-full h-full object-cover transition-opacity duration-200"
                  />
                </button>

                {/* Zoom / Expand Icon on the Photo */}
                <button
                  type="button"
                  onClick={(e) => openLightbox(selectedIndex, e.currentTarget)}
                  aria-label={contentAr.gallery.zoomLabel}
                  className="absolute top-3 end-3 w-11 h-11 rounded-full bg-[var(--white)]/95 border border-[var(--line)] text-[var(--navy)] hover:bg-[var(--sky-pale)] inline-flex items-center justify-center transition-colors cursor-pointer"
                  style={{ boxShadow: '0 4px 12px rgba(27, 43, 102, 0.14)' }}
                >
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </button>

                {/* Inline Navigation Arrows on the Frame */}
                <button
                  type="button"
                  onClick={handleGalleryPrev}
                  aria-label={contentAr.gallery.prevLabel}
                  className="absolute top-1/2 -translate-y-1/2 start-3 w-11 h-11 rounded-full bg-[var(--white)]/95 border border-[var(--line)] text-[var(--navy)] hover:bg-[var(--sky-pale)] inline-flex items-center justify-center transition-colors cursor-pointer"
                  style={{ boxShadow: '0 4px 12px rgba(27, 43, 102, 0.14)' }}
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleGalleryNext}
                  aria-label={contentAr.gallery.nextLabel}
                  className="absolute top-1/2 -translate-y-1/2 end-3 w-11 h-11 rounded-full bg-[var(--white)]/95 border border-[var(--line)] text-[var(--navy)] hover:bg-[var(--sky-pale)] inline-flex items-center justify-center transition-colors cursor-pointer"
                  style={{ boxShadow: '0 4px 12px rgba(27, 43, 102, 0.14)' }}
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-3 text-[16px] font-medium text-[var(--navy)]">
                {currentPhoto.caption}
              </p>
            </div>

            {/* 8 Clickable Thumbnails */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-4 gap-3 sm:gap-4">
                {photos.map((photo, index) => {
                  const isSelected = index === selectedIndex;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      aria-label={`عرض صورة: ${photo.caption}`}
                      aria-pressed={isSelected}
                      className={`aspect-[4/5] w-full rounded-[12px] overflow-hidden border transition-all duration-150 cursor-pointer ${
                        isSelected
                          ? 'border-[var(--dome-blue)] ring-2 ring-[var(--dome-blue)] ring-offset-2'
                          : 'border-[var(--line)] opacity-80 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={270}
                        height={338}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        style={{ objectPosition: photo.objectPosition || '50% 55%' }}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Keyboard-Accessible Lightbox Modal */}
      {activeLightboxPhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPhoto.caption}
          className="fixed inset-0 z-50 bg-[#0F193D]/85 flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-2xl bg-[var(--white)] rounded-[16px] border border-[var(--line)] overflow-hidden p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <p className="text-[15px] font-medium text-[var(--navy)] tabular-nums">
                {activeLightboxPhoto.caption} ({lightboxIndex + 1} / {photos.length})
              </p>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeLightbox}
                aria-label={contentAr.gallery.closeLabel}
                className="w-11 h-11 rounded-full border border-[var(--line)] text-[var(--navy)] hover:bg-[var(--sky-pale)] inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-[4/5] max-h-[68vh] mx-auto w-auto overflow-hidden rounded-[12px] bg-[var(--sky-pale)]">
              <img
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={showLightboxPrev}
                className="h-11 px-5 rounded-full border border-[var(--line)] text-[var(--navy)] hover:bg-[var(--sky-pale)] inline-flex items-center gap-2 text-[14px] font-medium transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
                <span>{contentAr.gallery.prevLabel}</span>
              </button>
              <button
                type="button"
                onClick={showLightboxNext}
                className="h-11 px-5 rounded-full border border-[var(--line)] text-[var(--navy)] hover:bg-[var(--sky-pale)] inline-flex items-center gap-2 text-[14px] font-medium transition-colors cursor-pointer"
              >
                <span>{contentAr.gallery.nextLabel}</span>
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
