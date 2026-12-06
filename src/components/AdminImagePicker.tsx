import { useRef, type ChangeEvent } from 'react';
import { Upload } from 'lucide-react';
import { RESORT_MEDIA_PRESETS } from '../context/SiteDataContext';

interface AdminImagePickerProps {
  label: string;
  value: string;
  onChange: (nextSrc: string) => void;
}

export function AdminImagePicker({
  label,
  value,
  onChange,
}: AdminImagePickerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const matchedPreset = RESORT_MEDIA_PRESETS.some((p) => p.src === value)
    ? value
    : '';

  return (
    <div className="flex flex-col gap-2">
      <span className="text-[13px] font-medium text-[var(--navy)]">{label}</span>
      <div className="flex flex-wrap items-center gap-3">
        <div className="w-16 h-16 rounded-[10px] overflow-hidden border border-[var(--line)] bg-[var(--sky-pale)] shrink-0">
          <img
            src={value}
            alt={label}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 min-w-[200px] flex flex-col sm:flex-row gap-2">
          <select
            aria-label={`اختر من صور المنتجع لـ ${label}`}
            value={matchedPreset}
            onChange={(e) => {
              if (e.target.value) onChange(e.target.value);
            }}
            className="h-10 flex-1 rounded-[10px] border border-[var(--line)] bg-[var(--white)] px-3 text-[13px] text-[var(--ink)]"
          >
            <option value="">
              {matchedPreset ? 'اختر صورة جاهزة...' : 'صورة مرفوعة مخصصة'}
            </option>
            {RESORT_MEDIA_PRESETS.map((preset) => (
              <option key={preset.src} value={preset.src}>
                {preset.label}
              </option>
            ))}
          </select>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="h-10 px-4 rounded-full border border-[var(--dome-blue)] text-[var(--dome-blue)] hover:bg-[var(--sky-pale)] text-[13px] font-medium inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            <span>رفع صورة</span>
          </button>
        </div>
      </div>
    </div>
  );
}
