import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { contentAr } from '../data/content.ar';
import { Reveal } from './Reveal';

export function ContactSection() {
  const { settings, buildWhatsAppLink } = useSiteData();

  const items = contentAr.contact.items.map((item) => {
    if (item.id === 'address') {
      return { ...item, value: settings.contact.addressDisplay };
    }
    if (item.id === 'phone') {
      return { ...item, value: settings.contact.phoneDisplay };
    }
    if (item.id === 'whatsapp') {
      return {
        ...item,
        value: settings.contact.whatsappNumber,
        href: buildWhatsAppLink('أهلاً، حابب أستفسر عن نيو بانوراما ريزورت.'),
      };
    }
    if (item.id === 'hours') {
      return { ...item, value: settings.contact.hoursDisplay };
    }
    return item;
  });

  return (
    <section id="contact" className="section-pad bg-[var(--sand)]">
      <div className="container-resort">
        <Reveal className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="mb-3 arabic-display">{settings.contact.title}</h2>
          <p className="text-[18px] text-[var(--ink-soft)]">{settings.contact.subtitle}</p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <Reveal className="lg:col-span-6">
            <div
              className="h-full bg-[var(--white)] rounded-[16px] border border-[var(--line)] p-6 sm:p-8 flex flex-col justify-between gap-6"
              style={{ boxShadow: 'var(--shadow-soft)' }}
            >
              <dl className="flex flex-col gap-5 m-0">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start gap-3.5 pb-4 border-b border-[var(--line)] last:border-b-0 last:pb-0"
                  >
                    <div
                      className={`w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0 ${
                        item.id === 'whatsapp'
                          ? 'bg-[#E8FAEF] text-[#25D366]'
                          : 'bg-[var(--sky-pale)] text-[var(--dome-blue)]'
                      }`}
                    >
                      {item.id === 'address' && <MapPin className="w-5 h-5" aria-hidden="true" />}
                      {item.id === 'phone' && <Phone className="w-5 h-5" aria-hidden="true" />}
                      {item.id === 'whatsapp' && <MessageCircle className="w-5 h-5" aria-hidden="true" />}
                      {item.id === 'facebook' && <ExternalLink className="w-5 h-5" aria-hidden="true" />}
                      {item.id === 'hours' && <Clock className="w-5 h-5" aria-hidden="true" />}
                    </div>
                    <div className="min-w-0">
                      <dt className="text-[15px] font-bold text-[var(--navy)] arabic-display">
                        {item.label}
                      </dt>
                      <dd className="m-0 mt-0.5 text-[16px] text-[var(--ink-soft)] break-words">
                        {'href' in item && item.href ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--dome-blue)] hover:underline inline-flex items-center gap-1.5 min-h-[44px]"
                          >
                            <span>{item.value}</span>
                          </a>
                        ) : (
                          item.value
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delayMs={60} className="lg:col-span-6">
            <div
              className="h-full min-h-[320px] bg-[var(--white)] rounded-[16px] border border-[var(--line)] p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-4"
              style={{ boxShadow: 'var(--shadow-soft)' }}
              role="region"
              aria-label={contentAr.contact.mapPlaceholder.title}
            >
              <div className="w-14 h-14 rounded-full bg-[var(--sky-pale)] border border-[var(--line)] flex items-center justify-center text-[var(--dome-blue)]">
                <MapPin className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-[20px] font-bold text-[var(--navy)] arabic-display">
                {contentAr.contact.mapPlaceholder.title}
              </h3>
              <p className="text-[15px] text-[var(--ink-soft)] max-w-[36ch]">
                {contentAr.contact.mapPlaceholder.note}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
