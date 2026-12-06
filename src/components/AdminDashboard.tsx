import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import {
  useSiteData,
  type RegistrationStatus,
  type SiteSettings,
} from '../context/SiteDataContext';
import { AdminImagePicker } from './AdminImagePicker';

interface AdminDashboardProps {
  onClose: () => void;
}

type AdminTab = 'registrations' | 'settings';
type FilterType = 'all' | 'room' | 'hall';
type EditorSection =
  | 'hero-intro'
  | 'rooms'
  | 'facilities'
  | 'island'
  | 'halls'
  | 'events'
  | 'gallery'
  | 'contact';

const SECTION_TABS: { id: EditorSection; label: string }[] = [
  { id: 'hero-intro', label: 'الهيرو والمقدمة' },
  { id: 'rooms', label: 'الغرف والأسعار' },
  { id: 'facilities', label: 'المرافق' },
  { id: 'island', label: 'رحلة الجزيرة' },
  { id: 'halls', label: 'القاعات' },
  { id: 'events', label: 'الفعاليات' },
  { id: 'gallery', label: 'جولة في الريزورت' },
  { id: 'contact', label: 'التواصل' },
];

export function AdminDashboard({ onClose }: AdminDashboardProps) {
  const {
    registrations,
    updateRegistrationStatus,
    settings,
    updateSettings,
    resetSettings,
  } = useSiteData();

  const [activeTab, setActiveTab] = useState<AdminTab>('registrations');
  const [filter, setFilter] = useState<FilterType>('all');
  const [activeSection, setActiveSection] = useState<EditorSection>('hero-intro');
  const [draft, setDraft] = useState<SiteSettings>(settings);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setDraft(settings);
  }, [settings]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const filteredRegistrations = registrations.filter((item) =>
    filter === 'all' ? true : item.type === filter,
  );

  const totalCount = registrations.length;
  const newCount = registrations.filter((r) => r.status === 'جديد').length;
  const confirmedCount = registrations.filter((r) => r.status === 'مؤكد').length;

  const handleSaveSettings = (e: FormEvent) => {
    e.preventDefault();
    updateSettings(draft);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleReset = () => {
    resetSettings();
    setSavedNotice(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="لوحة التحكم"
      className="fixed inset-0 z-50 bg-[var(--sky-pale)] overflow-y-auto"
    >
      {/* Top Admin Header */}
      <header className="sticky top-0 z-10 bg-[var(--white)] border-b border-[var(--line)]">
        <div className="container-resort h-[72px] flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-[20px] sm:text-[22px] font-bold text-[var(--navy)] truncate">
              لوحة التحكم
            </h1>
            <p className="text-[13px] text-[var(--ink-soft)] truncate">
              معاينة أولية ببيانات شكلية لمتابعة الطلبات وتحديث محتوى وصور الأقسام
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-[var(--line)] bg-[var(--white)] text-[var(--navy)] hover:bg-[var(--sky-pale)] text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
            <span>العودة للموقع</span>
          </button>
        </div>
      </header>

      <main className="container-resort py-8 sm:py-10">
        {/* Segmented Tab Switcher */}
        <div className="inline-flex items-center gap-1 p-1 bg-[var(--white)] border border-[var(--line)] rounded-[14px] mb-8">
          <button
            type="button"
            onClick={() => setActiveTab('registrations')}
            className={`h-11 px-5 rounded-[10px] text-[15px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'registrations'
                ? 'bg-[var(--dome-blue)] text-[var(--white)]'
                : 'text-[var(--ink-soft)] hover:text-[var(--navy)]'
            }`}
          >
            التسجيلات والطلبات
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className={`h-11 px-5 rounded-[10px] text-[15px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'settings'
                ? 'bg-[var(--dome-blue)] text-[var(--white)]'
                : 'text-[var(--ink-soft)] hover:text-[var(--navy)]'
            }`}
          >
            تحديث بيانات الموقع
          </button>
        </div>

        {activeTab === 'registrations' && (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[var(--white)] rounded-[16px] border border-[var(--line)] p-5">
                <p className="text-[14px] text-[var(--ink-soft)]">إجمالي الطلبات</p>
                <p className="mt-1 text-[28px] font-bold text-[var(--navy)] tabular-nums">
                  {totalCount}
                </p>
              </div>
              <div className="bg-[var(--white)] rounded-[16px] border border-[var(--line)] p-5">
                <p className="text-[14px] text-[var(--ink-soft)]">طلبات جديدة</p>
                <p className="mt-1 text-[28px] font-bold text-[var(--dome-blue)] tabular-nums">
                  {newCount}
                </p>
              </div>
              <div className="bg-[var(--white)] rounded-[16px] border border-[var(--line)] p-5">
                <p className="text-[14px] text-[var(--ink-soft)]">حجوزات مؤكدة</p>
                <p className="mt-1 text-[28px] font-bold text-[var(--navy)] tabular-nums">
                  {confirmedCount}
                </p>
              </div>
            </div>

            <div className="bg-[var(--white)] rounded-[16px] border border-[var(--line)] overflow-hidden">
              <div className="p-5 border-b border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="text-[20px] font-bold text-[var(--navy)]">
                  سجل طلبات الحجز والاستفسار
                </h2>

                <div className="inline-flex items-center gap-1 p-1 bg-[var(--sky-pale)] rounded-[10px] w-fit">
                  {(
                    [
                      { id: 'all', label: 'الكل' },
                      { id: 'room', label: 'الغرف' },
                      { id: 'hall', label: 'القاعات' },
                    ] as const
                  ).map((btn) => (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => setFilter(btn.id)}
                      className={`px-3.5 py-1.5 rounded-[8px] text-[14px] font-medium transition-colors cursor-pointer ${
                        filter === btn.id
                          ? 'bg-[var(--white)] text-[var(--navy)]'
                          : 'text-[var(--ink-soft)] hover:text-[var(--navy)]'
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-start border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--line)] text-[13px] text-[var(--ink-soft)]">
                      <th className="py-3.5 px-5 text-start font-medium">العميل</th>
                      <th className="py-3.5 px-5 text-start font-medium">النوع والخدمة</th>
                      <th className="py-3.5 px-5 text-start font-medium">التفاصيل</th>
                      <th className="py-3.5 px-5 text-start font-medium">التوقيت</th>
                      <th className="py-3.5 px-5 text-start font-medium">الحالة</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRegistrations.map((row) => (
                      <tr
                        key={row.id}
                        className="border-b border-[var(--line)] last:border-b-0 text-[15px]"
                      >
                        <td className="py-4 px-5 align-top">
                          <p className="font-medium text-[var(--navy)]">{row.customerName}</p>
                          <p className="text-[13px] text-[var(--ink-soft)] tabular-nums" dir="ltr">
                            {row.phone}
                          </p>
                        </td>
                        <td className="py-4 px-5 align-top">
                          <p className="font-medium text-[var(--navy)]">{row.title}</p>
                          <p className="text-[13px] text-[var(--ink-soft)]">
                            {row.type === 'room' ? 'حجز غرفة' : 'طلب قاعة'}
                          </p>
                        </td>
                        <td className="py-4 px-5 align-top text-[14px] text-[var(--ink-soft)] tabular-nums">
                          {row.details}
                        </td>
                        <td className="py-4 px-5 align-top text-[14px] text-[var(--ink-soft)] whitespace-nowrap">
                          {row.createdAt}
                        </td>
                        <td className="py-4 px-5 align-top">
                          <select
                            aria-label={`حالة طلب ${row.customerName}`}
                            value={row.status}
                            onChange={(e) =>
                              updateRegistrationStatus(
                                row.id,
                                e.target.value as RegistrationStatus,
                              )
                            }
                            className="h-10 rounded-[10px] border border-[var(--line)] bg-[var(--white)] px-3 text-[14px] text-[var(--navy)]"
                          >
                            <option value="جديد">جديد</option>
                            <option value="تم التواصل">تم التواصل</option>
                            <option value="مؤكد">مؤكد</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <form onSubmit={handleSaveSettings} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Section Selector Sidebar */}
            <aside className="lg:col-span-3 bg-[var(--white)] rounded-[16px] border border-[var(--line)] p-3 flex lg:flex-col gap-1 overflow-x-auto">
              {SECTION_TABS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActiveSection(sec.id)}
                  className={`h-11 px-4 rounded-[12px] text-[14px] font-medium text-start whitespace-nowrap transition-colors cursor-pointer ${
                    activeSection === sec.id
                      ? 'bg-[var(--sky-pale)] text-[var(--dome-blue)] font-bold'
                      : 'text-[var(--ink-soft)] hover:text-[var(--navy)] hover:bg-[var(--sky-pale)]/50'
                  }`}
                >
                  {sec.label}
                </button>
              ))}
            </aside>

            {/* Section Content & Image Editor */}
            <div className="lg:col-span-9 flex flex-col gap-6">
              {activeSection === 'hero-intro' && (
                <div className="bg-[var(--white)] rounded-[16px] border border-[var(--line)] p-6 flex flex-col gap-6">
                  <div>
                    <h2 className="text-[20px] font-bold text-[var(--navy)] mb-4">
                      قسم الواجهة الرئيسية (Hero)
                    </h2>
                    <div className="grid grid-cols-1 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="ed-hero-h1" className="text-[14px] font-medium text-[var(--navy)]">
                          العنوان الرئيسي
                        </label>
                        <input
                          id="ed-hero-h1"
                          type="text"
                          value={draft.hero.headline}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              hero: { ...prev.hero, headline: e.target.value },
                            }))
                          }
                          className="h-11 rounded-[12px] border border-[var(--line)] px-3.5 text-[15px]"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="ed-hero-sub" className="text-[14px] font-medium text-[var(--navy)]">
                          الوصف المختصر
                        </label>
                        <input
                          id="ed-hero-sub"
                          type="text"
                          value={draft.hero.subheadline}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              hero: { ...prev.hero, subheadline: e.target.value },
                            }))
                          }
                          className="h-11 rounded-[12px] border border-[var(--line)] px-3.5 text-[15px]"
                        />
                      </div>
                      <AdminImagePicker
                        label="صورة الواجهة الرئيسية"
                        value={draft.hero.image}
                        onChange={(src) =>
                          setDraft((prev) => ({
                            ...prev,
                            hero: { ...prev.hero, image: src },
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[var(--line)]">
                    <h2 className="text-[20px] font-bold text-[var(--navy)] mb-4">
                      قسم المقدمة والترحيب
                    </h2>
                    <div className="grid grid-cols-1 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="ed-intro-title" className="text-[14px] font-medium text-[var(--navy)]">
                          العنوان
                        </label>
                        <input
                          id="ed-intro-title"
                          type="text"
                          value={draft.intro.title}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              intro: { ...prev.intro, title: e.target.value },
                            }))
                          }
                          className="h-11 rounded-[12px] border border-[var(--line)] px-3.5 text-[15px]"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="ed-intro-text" className="text-[14px] font-medium text-[var(--navy)]">
                          النص التعريفي
                        </label>
                        <textarea
                          id="ed-intro-text"
                          rows={3}
                          value={draft.intro.text}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              intro: { ...prev.intro, text: e.target.value },
                            }))
                          }
                          className="rounded-[12px] border border-[var(--line)] p-3.5 text-[15px]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'rooms' && (
                <div className="bg-[var(--white)] rounded-[16px] border border-[var(--line)] p-6 flex flex-col gap-5">
                  <h2 className="text-[20px] font-bold text-[var(--navy)]">
                    غرف نتائج البحث والأسعار الاسترشادية
                  </h2>
                  {draft.searchRooms.map((room, idx) => (
                    <div
                      key={room.id}
                      className="rounded-[14px] border border-[var(--line)] p-4 grid grid-cols-1 md:grid-cols-2 gap-4"
                    >
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[13px] font-medium text-[var(--navy)]">
                          اسم الغرفة
                        </label>
                        <input
                          type="text"
                          value={room.name}
                          onChange={(e) => {
                            const next = [...draft.searchRooms];
                            next[idx] = { ...room, name: e.target.value };
                            setDraft((prev) => ({ ...prev, searchRooms: next }));
                          }}
                          className="h-10 rounded-[10px] border border-[var(--line)] px-3 text-[14px]"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[13px] font-medium text-[var(--navy)]">
                          سعر الليلة (ج.م)
                        </label>
                        <input
                          type="number"
                          min={100}
                          step={50}
                          value={room.nightlyPrice}
                          onChange={(e) => {
                            const next = [...draft.searchRooms];
                            next[idx] = {
                              ...room,
                              nightlyPrice: Number(e.target.value) || 0,
                            };
                            setDraft((prev) => ({ ...prev, searchRooms: next }));
                          }}
                          className="h-10 rounded-[10px] border border-[var(--line)] px-3 text-[14px] tabular-nums"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[13px] font-medium text-[var(--navy)]">
                          نوع السرير والوصف
                        </label>
                        <input
                          type="text"
                          value={room.bedType}
                          onChange={(e) => {
                            const next = [...draft.searchRooms];
                            next[idx] = { ...room, bedType: e.target.value };
                            setDraft((prev) => ({ ...prev, searchRooms: next }));
                          }}
                          className="h-10 rounded-[10px] border border-[var(--line)] px-3 text-[14px]"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[13px] font-medium text-[var(--navy)]">
                          نظام الوجبات
                        </label>
                        <input
                          type="text"
                          value={room.mealPlan}
                          onChange={(e) => {
                            const next = [...draft.searchRooms];
                            next[idx] = { ...room, mealPlan: e.target.value };
                            setDraft((prev) => ({ ...prev, searchRooms: next }));
                          }}
                          className="h-10 rounded-[10px] border border-[var(--line)] px-3 text-[14px]"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <AdminImagePicker
                          label={`صورة ${room.name}`}
                          value={room.image}
                          onChange={(src) => {
                            const next = [...draft.searchRooms];
                            next[idx] = { ...room, image: src };
                            setDraft((prev) => ({ ...prev, searchRooms: next }));
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeSection === 'facilities' && (
                <div className="bg-[var(--white)] rounded-[16px] border border-[var(--line)] p-6 flex flex-col gap-5">
                  <h2 className="text-[20px] font-bold text-[var(--navy)]">
                    محتوى وصور قسم المرافق
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[14px] font-medium text-[var(--navy)]">عنوان القسم</label>
                      <input
                        type="text"
                        value={draft.facilities.title}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            facilities: { ...prev.facilities, title: e.target.value },
                          }))
                        }
                        className="h-11 rounded-[12px] border border-[var(--line)] px-3.5 text-[15px]"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[14px] font-medium text-[var(--navy)]">الوصف الفرعي</label>
                      <input
                        type="text"
                        value={draft.facilities.subtitle}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            facilities: { ...prev.facilities, subtitle: e.target.value },
                          }))
                        }
                        className="h-11 rounded-[12px] border border-[var(--line)] px-3.5 text-[15px]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-4">
                    {draft.facilities.images.map((img, idx) => (
                      <div
                        key={img.id}
                        className="rounded-[14px] border border-[var(--line)] p-4 flex flex-col gap-3"
                      >
                        <div className="flex flex-col gap-1">
                          <label className="text-[13px] font-medium text-[var(--navy)]">
                            تسمية الصورة ({idx + 1})
                          </label>
                          <input
                            type="text"
                            value={img.caption}
                            onChange={(e) => {
                              const nextImgs = [...draft.facilities.images];
                              nextImgs[idx] = { ...img, caption: e.target.value };
                              setDraft((prev) => ({
                                ...prev,
                                facilities: { ...prev.facilities, images: nextImgs },
                              }));
                            }}
                            className="h-10 rounded-[10px] border border-[var(--line)] px-3 text-[14px]"
                          />
                        </div>
                        <AdminImagePicker
                          label="ملف الصورة"
                          value={img.src}
                          onChange={(src) => {
                            const nextImgs = [...draft.facilities.images];
                            nextImgs[idx] = { ...img, src };
                            setDraft((prev) => ({
                              ...prev,
                              facilities: { ...prev.facilities, images: nextImgs },
                            }));
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === 'island' && (
                <div className="bg-[var(--white)] rounded-[16px] border border-[var(--line)] p-6 flex flex-col gap-5">
                  <h2 className="text-[20px] font-bold text-[var(--navy)]">
                    محتوى وصور رحلة الجزيرة
                  </h2>
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[14px] font-medium text-[var(--navy)]">العنوان</label>
                      <input
                        type="text"
                        value={draft.island.title}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            island: { ...prev.island, title: e.target.value },
                          }))
                        }
                        className="h-11 rounded-[12px] border border-[var(--line)] px-3.5 text-[15px]"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[14px] font-medium text-[var(--navy)]">الوصف</label>
                      <textarea
                        rows={2}
                        value={draft.island.text}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            island: { ...prev.island, text: e.target.value },
                          }))
                        }
                        className="rounded-[12px] border border-[var(--line)] p-3.5 text-[15px]"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[14px] font-medium text-[var(--navy)]">ملاحظة المواعيد والأسعار</label>
                      <input
                        type="text"
                        value={draft.island.pendingMeta}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            island: { ...prev.island, pendingMeta: e.target.value },
                          }))
                        }
                        className="h-11 rounded-[12px] border border-[var(--line)] px-3.5 text-[15px]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-4">
                    {draft.island.photos.map((photo, idx) => (
                      <div key={photo.id} className="rounded-[14px] border border-[var(--line)] p-4">
                        <AdminImagePicker
                          label={`صورة رحلة الجزيرة (${idx + 1})`}
                          value={photo.src}
                          onChange={(src) => {
                            const nextPhotos = [...draft.island.photos];
                            nextPhotos[idx] = { ...photo, src };
                            setDraft((prev) => ({
                              ...prev,
                              island: { ...prev.island, photos: nextPhotos },
                            }));
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === 'halls' && (
                <div className="bg-[var(--white)] rounded-[16px] border border-[var(--line)] p-6 flex flex-col gap-5">
                  <h2 className="text-[20px] font-bold text-[var(--navy)]">
                    محتوى وصور قسم القاعات والأفراح
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[14px] font-medium text-[var(--navy)]">عنوان القسم</label>
                      <input
                        type="text"
                        value={draft.halls.title}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            halls: { ...prev.halls, title: e.target.value },
                          }))
                        }
                        className="h-11 rounded-[12px] border border-[var(--line)] px-3.5 text-[15px]"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[14px] font-medium text-[var(--navy)]">النص التوضيحي</label>
                      <input
                        type="text"
                        value={draft.halls.text}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            halls: { ...prev.halls, text: e.target.value },
                          }))
                        }
                        className="h-11 rounded-[12px] border border-[var(--line)] px-3.5 text-[15px]"
                      />
                    </div>
                  </div>
                  {draft.halls.items.map((hall, idx) => (
                    <div
                      key={hall.id}
                      className="rounded-[14px] border border-[var(--line)] p-4 grid grid-cols-1 md:grid-cols-2 gap-4"
                    >
                      <div className="flex flex-col gap-1">
                        <label className="text-[13px] font-medium text-[var(--navy)]">اسم القاعة</label>
                        <input
                          type="text"
                          value={hall.title}
                          onChange={(e) => {
                            const next = [...draft.halls.items];
                            next[idx] = { ...hall, title: e.target.value };
                            setDraft((prev) => ({
                              ...prev,
                              halls: { ...prev.halls, items: next },
                            }));
                          }}
                          className="h-10 rounded-[10px] border border-[var(--line)] px-3 text-[14px]"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[13px] font-medium text-[var(--navy)]">السعة</label>
                        <input
                          type="text"
                          value={hall.capacityLabel}
                          onChange={(e) => {
                            const next = [...draft.halls.items];
                            next[idx] = { ...hall, capacityLabel: e.target.value };
                            setDraft((prev) => ({
                              ...prev,
                              halls: { ...prev.halls, items: next },
                            }));
                          }}
                          className="h-10 rounded-[10px] border border-[var(--line)] px-3 text-[14px]"
                        />
                      </div>
                      <div className="md:col-span-2 flex flex-col gap-1">
                        <label className="text-[13px] font-medium text-[var(--navy)]">وصف القاعة</label>
                        <input
                          type="text"
                          value={hall.description}
                          onChange={(e) => {
                            const next = [...draft.halls.items];
                            next[idx] = { ...hall, description: e.target.value };
                            setDraft((prev) => ({
                              ...prev,
                              halls: { ...prev.halls, items: next },
                            }));
                          }}
                          className="h-10 rounded-[10px] border border-[var(--line)] px-3 text-[14px]"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <AdminImagePicker
                          label={`صورة ${hall.title}`}
                          value={hall.image || ''}
                          onChange={(src) => {
                            const next = [...draft.halls.items];
                            next[idx] = { ...hall, image: src };
                            setDraft((prev) => ({
                              ...prev,
                              halls: { ...prev.halls, items: next },
                            }));
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeSection === 'events' && (
                <div className="bg-[var(--white)] rounded-[16px] border border-[var(--line)] p-6 flex flex-col gap-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h2 className="text-[20px] font-bold text-[var(--navy)]">
                      محتوى وصور قسم الفعاليات
                    </h2>
                    <label className="inline-flex items-center gap-2.5 text-[15px] font-medium text-[var(--navy)] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={draft.eventsSection.showEvents}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            eventsSection: {
                              ...prev.eventsSection,
                              showEvents: e.target.checked,
                            },
                          }))
                        }
                        className="w-5 h-5 accent-[var(--dome-blue)]"
                      />
                      <span>إظهار قسم الفعاليات في الموقع</span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[14px] font-medium text-[var(--navy)]">عنوان القسم</label>
                      <input
                        type="text"
                        value={draft.eventsSection.title}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            eventsSection: { ...prev.eventsSection, title: e.target.value },
                          }))
                        }
                        className="h-11 rounded-[12px] border border-[var(--line)] px-3.5 text-[15px]"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[14px] font-medium text-[var(--navy)]">الوصف الفرعي</label>
                      <input
                        type="text"
                        value={draft.eventsSection.subtitle}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            eventsSection: {
                              ...prev.eventsSection,
                              subtitle: e.target.value,
                            },
                          }))
                        }
                        className="h-11 rounded-[12px] border border-[var(--line)] px-3.5 text-[15px]"
                      />
                    </div>
                  </div>

                  {draft.eventsSection.items.map((ev, idx) => (
                    <div
                      key={ev.id}
                      className="rounded-[14px] border border-[var(--line)] p-4 grid grid-cols-1 md:grid-cols-2 gap-4"
                    >
                      <div className="flex flex-col gap-1">
                        <label className="text-[13px] font-medium text-[var(--navy)]">عنوان الفعالية</label>
                        <input
                          type="text"
                          value={ev.title}
                          onChange={(e) => {
                            const next = [...draft.eventsSection.items];
                            next[idx] = { ...ev, title: e.target.value };
                            setDraft((prev) => ({
                              ...prev,
                              eventsSection: { ...prev.eventsSection, items: next },
                            }));
                          }}
                          className="h-10 rounded-[10px] border border-[var(--line)] px-3 text-[14px]"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[13px] font-medium text-[var(--navy)]">الموعد</label>
                        <input
                          type="text"
                          value={ev.dateLabel}
                          onChange={(e) => {
                            const next = [...draft.eventsSection.items];
                            next[idx] = { ...ev, dateLabel: e.target.value };
                            setDraft((prev) => ({
                              ...prev,
                              eventsSection: { ...prev.eventsSection, items: next },
                            }));
                          }}
                          className="h-10 rounded-[10px] border border-[var(--line)] px-3 text-[14px]"
                        />
                      </div>
                      <div className="md:col-span-2 flex flex-col gap-1">
                        <label className="text-[13px] font-medium text-[var(--navy)]">وصف الفعالية</label>
                        <input
                          type="text"
                          value={ev.summary}
                          onChange={(e) => {
                            const next = [...draft.eventsSection.items];
                            next[idx] = { ...ev, summary: e.target.value };
                            setDraft((prev) => ({
                              ...prev,
                              eventsSection: { ...prev.eventsSection, items: next },
                            }));
                          }}
                          className="h-10 rounded-[10px] border border-[var(--line)] px-3 text-[14px]"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <AdminImagePicker
                          label={`صورة ${ev.title}`}
                          value={ev.image}
                          onChange={(src) => {
                            const next = [...draft.eventsSection.items];
                            next[idx] = { ...ev, image: src };
                            setDraft((prev) => ({
                              ...prev,
                              eventsSection: { ...prev.eventsSection, items: next },
                            }));
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeSection === 'gallery' && (
                <div className="bg-[var(--white)] rounded-[16px] border border-[var(--line)] p-6 flex flex-col gap-5">
                  <h2 className="text-[20px] font-bold text-[var(--navy)]">
                    محتوى وصور معرض جولة في الريزورت
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[14px] font-medium text-[var(--navy)]">عنوان القسم</label>
                      <input
                        type="text"
                        value={draft.gallerySection.title}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            gallerySection: { ...prev.gallerySection, title: e.target.value },
                          }))
                        }
                        className="h-11 rounded-[12px] border border-[var(--line)] px-3.5 text-[15px]"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[14px] font-medium text-[var(--navy)]">الوصف الفرعي</label>
                      <input
                        type="text"
                        value={draft.gallerySection.subtitle}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            gallerySection: {
                              ...prev.gallerySection,
                              subtitle: e.target.value,
                            },
                          }))
                        }
                        className="h-11 rounded-[12px] border border-[var(--line)] px-3.5 text-[15px]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-4">
                    {draft.gallerySection.photos.map((photo, idx) => (
                      <div
                        key={photo.id}
                        className="rounded-[14px] border border-[var(--line)] p-4 flex flex-col gap-3"
                      >
                        <div className="flex flex-col gap-1">
                          <label className="text-[13px] font-medium text-[var(--navy)]">
                            تسمية الصورة ({idx + 1})
                          </label>
                          <input
                            type="text"
                            value={photo.caption}
                            onChange={(e) => {
                              const next = [...draft.gallerySection.photos];
                              next[idx] = { ...photo, caption: e.target.value };
                              setDraft((prev) => ({
                                ...prev,
                                gallerySection: { ...prev.gallerySection, photos: next },
                              }));
                            }}
                            className="h-10 rounded-[10px] border border-[var(--line)] px-3 text-[14px]"
                          />
                        </div>
                        <AdminImagePicker
                          label={`ملف الصورة (${idx + 1})`}
                          value={photo.src}
                          onChange={(src) => {
                            const next = [...draft.gallerySection.photos];
                            next[idx] = { ...photo, src };
                            setDraft((prev) => ({
                              ...prev,
                              gallerySection: { ...prev.gallerySection, photos: next },
                            }));
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === 'contact' && (
                <div className="bg-[var(--white)] rounded-[16px] border border-[var(--line)] p-6 flex flex-col gap-4">
                  <h2 className="text-[20px] font-bold text-[var(--navy)]">
                    محتوى وبيانات قسم التواصل
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[14px] font-medium text-[var(--navy)]">العنوان</label>
                      <input
                        type="text"
                        value={draft.contact.title}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            contact: { ...prev.contact, title: e.target.value },
                          }))
                        }
                        className="h-11 rounded-[12px] border border-[var(--line)] px-3.5 text-[15px]"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[14px] font-medium text-[var(--navy)]">النص الفرعي</label>
                      <input
                        type="text"
                        value={draft.contact.subtitle}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            contact: { ...prev.contact, subtitle: e.target.value },
                          }))
                        }
                        className="h-11 rounded-[12px] border border-[var(--line)] px-3.5 text-[15px]"
                      />
                    </div>
                    <div className="md:col-span-2 flex flex-col gap-1.5">
                      <label className="text-[14px] font-medium text-[var(--navy)]">عنوان المكان</label>
                      <input
                        type="text"
                        value={draft.contact.addressDisplay}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            contact: { ...prev.contact, addressDisplay: e.target.value },
                          }))
                        }
                        className="h-11 rounded-[12px] border border-[var(--line)] px-3.5 text-[15px]"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[14px] font-medium text-[var(--navy)]">رقم التليفون</label>
                      <input
                        type="text"
                        value={draft.contact.phoneDisplay}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            contact: { ...prev.contact, phoneDisplay: e.target.value },
                          }))
                        }
                        className="h-11 rounded-[12px] border border-[var(--line)] px-3.5 text-[15px]"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[14px] font-medium text-[var(--navy)]">رقم الواتساب (بدون +)</label>
                      <input
                        type="text"
                        dir="ltr"
                        value={draft.contact.whatsappNumber}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            contact: { ...prev.contact, whatsappNumber: e.target.value },
                          }))
                        }
                        className="h-11 rounded-[12px] border border-[var(--line)] px-3.5 text-[15px] text-end tabular-nums"
                      />
                    </div>
                    <div className="md:col-span-2 flex flex-col gap-1.5">
                      <label className="text-[14px] font-medium text-[var(--navy)]">مواعيد العمل</label>
                      <input
                        type="text"
                        value={draft.contact.hoursDisplay}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            contact: { ...prev.contact, hoursDisplay: e.target.value },
                          }))
                        }
                        className="h-11 rounded-[12px] border border-[var(--line)] px-3.5 text-[15px]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Save Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="h-12 px-7 rounded-full bg-[var(--dome-blue)] hover:bg-[var(--dome-blue-hover)] text-[var(--white)] text-[15px] font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>حفظ التغييرات</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="h-12 px-6 rounded-full border border-[var(--line)] bg-[var(--white)] text-[var(--navy)] hover:bg-[var(--sky-pale)] text-[15px] font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>استعادة الافتراضي</span>
                  </button>
                </div>

                {savedNotice && (
                  <p role="status" className="text-[15px] font-medium text-[var(--dome-blue)]">
                    تم تحديث محتوى وصور الموقع في المعاينة الحالية.
                  </p>
                )}
              </div>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
