import { ImageOff } from 'lucide-react';

interface MediaPlaceholderProps {
  label: string;
  aspectClass?: string;
  surface?: 'sky' | 'sand';
}

export function MediaPlaceholder({
  label,
  aspectClass = 'aspect-[4/5]',
  surface = 'sky',
}: MediaPlaceholderProps) {
  const bgClass = surface === 'sand' ? 'bg-[var(--sand)]' : 'bg-[var(--sky-pale)]';

  return (
    <div
      className={`${aspectClass} ${bgClass} w-full rounded-[12px] border border-[var(--line)] flex flex-col items-center justify-center p-6 text-center gap-3`}
      role="img"
      aria-label={label}
    >
      <div className="w-12 h-12 rounded-full bg-[var(--white)] border border-[var(--line)] flex items-center justify-center text-[var(--ink-soft)]">
        <ImageOff className="w-5 h-5" aria-hidden="true" />
      </div>
      <p className="text-[14px] font-medium text-[var(--ink-soft)] max-w-[24ch] leading-relaxed">
        {label}
      </p>
    </div>
  );
}
