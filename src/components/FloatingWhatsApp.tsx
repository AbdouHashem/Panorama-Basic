import { MessageCircle } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { contentAr } from '../data/content.ar';

export function FloatingWhatsApp() {
  const { buildWhatsAppLink } = useSiteData();
  const waUrl = buildWhatsAppLink(contentAr.floatingWhatsapp.message);

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={contentAr.floatingWhatsapp.ariaLabel}
      className="fixed bottom-5 end-5 z-30 inline-flex items-center justify-center gap-2 h-12 px-5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-[var(--white)] text-[15px] font-medium whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5"
      style={{ boxShadow: '0 8px 24px rgba(37, 211, 102, 0.32)' }}
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span>{contentAr.floatingWhatsapp.label}</span>
    </a>
  );
}
