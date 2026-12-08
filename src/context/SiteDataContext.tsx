import { createContext, useContext, useState, type ReactNode } from 'react';
import {
  contentAr,
  SHOW_EVENTS_SECTION,
  WHATSAPP_NUMBER_PLACEHOLDER,
  type EventItem,
  type GalleryPhoto,
  type HallItem,
  type SearchRoomOption,
} from '../data/content.ar';

export type RegistrationType = 'room' | 'hall';
export type RegistrationStatus = 'جديد' | 'تم التواصل' | 'مؤكد';

export interface RegistrationRecord {
  id: string;
  type: RegistrationType;
  customerName: string;
  phone: string;
  title: string;
  details: string;
  createdAt: string;
  status: RegistrationStatus;
}

export interface EditableFacilityImage {
  id: 'pool' | 'family' | 'kids';
  src: string;
  alt: string;
  caption: string;
}

export interface EditableIslandPhoto {
  id: string;
  src: string;
  alt: string;
  objectPosition?: string;
}

export interface SiteSettings {
  hero: {
    headline: string;
    subheadline: string;
    image: string;
  };
  intro: {
    title: string;
    text: string;
  };
  searchRooms: SearchRoomOption[];
  facilities: {
    title: string;
    subtitle: string;
    images: EditableFacilityImage[];
  };
  island: {
    title: string;
    text: string;
    pendingMeta: string;
    photos: EditableIslandPhoto[];
  };
  halls: {
    title: string;
    text: string;
    items: HallItem[];
  };
  eventsSection: {
    showEvents: boolean;
    title: string;
    subtitle: string;
    items: EventItem[];
  };
  gallerySection: {
    title: string;
    subtitle: string;
    photos: GalleryPhoto[];
  };
  contact: {
    title: string;
    subtitle: string;
    addressDisplay: string;
    phoneDisplay: string;
    whatsappNumber: string;
    hoursDisplay: string;
  };
}

interface SiteDataContextValue {
  registrations: RegistrationRecord[];
  addRegistration: (
    item: Omit<RegistrationRecord, 'id' | 'createdAt' | 'status'>,
  ) => void;
  updateRegistrationStatus: (id: string, status: RegistrationStatus) => void;
  settings: SiteSettings;
  updateSettings: (next: SiteSettings) => void;
  resetSettings: () => void;
  buildWhatsAppLink: (message: string) => string;
}

export const RESORT_MEDIA_PRESETS: { label: string; src: string }[] = [
  { label: 'واجهة الريزورت وقت الغروب (Hero)', src: '/assets/aistudio/Mediterranean_Resort_at_Golden_Hour_3e3e05ae.png' },
  { label: 'مباني الريزورت والقباب', src: '/assets/aistudio/hero-domes_1938b737.jpg' },
  { label: 'حماما السباحة', src: '/assets/aistudio/pool-wide_0ff33193.jpg' },
  { label: 'عائلة في الريزورت', src: '/assets/aistudio/family-1_bf7672ef.jpg' },
  { label: 'أطفال بجوار المسبح والبحيرة', src: '/assets/aistudio/image_c4cbd9f6.png' },
  { label: 'غرفة ديلوكس ١', src: '/assets/aistudio/room-1_4723014e.jpg' },
  { label: 'غرفة توأم ٢', src: '/assets/aistudio/room-2_af5d48d1.jpg' },
  { label: 'جناح ٣', src: '/assets/aistudio/room-3_fedfcd29.jpg' },
  { label: 'ركنة الغرفة ٤', src: '/assets/aistudio/room-4_cd3de9df.jpg' },
  { label: 'مراكب البحيرة', src: '/assets/aistudio/lake-boats_76f4ffd0.jpg' },
  { label: 'مخيم الجزيرة', src: '/assets/aistudio/island-camp_1da64b2b.jpg' },
  { label: 'طفل وخيمة الجزيرة', src: '/assets/aistudio/island-boy-tent_0605ff0d.jpg' },
  { label: 'قاعة شذى', src: '/assets/aistudio/hall-shatha-wide_e88ef25f.jpg' },
  { label: 'نجفة قاعة شذى', src: '/assets/aistudio/hall-shatha-chandelier_07b93ee7.jpg' },
  { label: 'قاعة حمام السباحة / الجلسة', src: '/assets/aistudio/image_ede7c07f.png' },
  { label: 'قاعة البحيرة وقت الغروب', src: '/assets/aistudio/hall-lake-dusk_72442549.jpg' },
  { label: 'كوشة قاعة البحيرة', src: '/assets/aistudio/hall-lake-kosha_d943a2de.jpg' },
  { label: 'تراس البحيرة', src: '/assets/aistudio/terrace-lake_52c2613d.jpg' },
  { label: 'عروض التنورة', src: '/assets/aistudio/image_ef4f083d.png' },
  { label: 'ليالي المولوية', src: '/assets/aistudio/image_0851fa1e.png' },
  { label: 'إنشاد ديني', src: '/assets/aistudio/image_787f7c45.png' },
];

const initialRegistrations: RegistrationRecord[] = [
  {
    id: 'reg-1',
    type: 'room',
    customerName: 'أحمد محمود (بيان تجريبي)',
    phone: '01000000001',
    title: 'غرفة ديلوكس مزدوجة',
    details: '2026-12-10 إلى 2026-12-12 · 2 بالغين',
    createdAt: 'منذ ساعتين',
    status: 'جديد',
  },
  {
    id: 'reg-2',
    type: 'hall',
    customerName: 'سارة حسن (بيان تجريبي)',
    phone: '01000000002',
    title: 'قاعة شذى · فرح',
    details: '450 ضيف · 2027-02-14',
    createdAt: 'أمس',
    status: 'تم التواصل',
  },
  {
    id: 'reg-3',
    type: 'room',
    customerName: 'محمود عادل (بيان تجريبي)',
    phone: '01000000003',
    title: 'جناح عائلي واسع',
    details: '2026-12-18 إلى 2026-12-21 · 3 بالغين و2 أطفال',
    createdAt: 'منذ يومين',
    status: 'مؤكد',
  },
  {
    id: 'reg-4',
    type: 'hall',
    customerName: 'شركة الوادي (بيان تجريبي)',
    phone: '01000000004',
    title: 'قاعة البحيرة · شركة',
    details: '700 ضيف · 2027-01-20',
    createdAt: 'منذ 3 أيام',
    status: 'جديد',
  },
];

function createDefaultSettings(): SiteSettings {
  return {
    hero: {
      headline: contentAr.hero.headline,
      subheadline: contentAr.hero.subheadline,
      image: contentAr.hero.image,
    },
    intro: {
      title: contentAr.intro.title,
      text: contentAr.intro.text,
    },
    searchRooms: contentAr.hero.searchRooms.map((room) => ({
      ...room,
      amenities: room.amenities.map((a) => ({ ...a })),
    })),
    facilities: {
      title: contentAr.facilities.title,
      subtitle: contentAr.facilities.subtitle,
      images: [
        { id: 'pool', ...contentAr.facilities.images.pool },
        { id: 'family', ...contentAr.facilities.images.family },
        { id: 'kids', ...contentAr.facilities.images.kids },
      ],
    },
    island: {
      title: contentAr.island.title,
      text: contentAr.island.text,
      pendingMeta: contentAr.island.pendingMeta,
      photos: contentAr.island.photos.map((p) => ({ ...p })),
    },
    halls: {
      title: contentAr.halls.title,
      text: contentAr.halls.text,
      items: contentAr.halls.items.map((h) => ({ ...h })),
    },
    eventsSection: {
      showEvents: SHOW_EVENTS_SECTION,
      title: contentAr.events.title,
      subtitle: contentAr.events.subtitle,
      items: contentAr.events.items.map((e) => ({ ...e })),
    },
    gallerySection: {
      title: contentAr.gallery.title,
      subtitle: contentAr.gallery.subtitle,
      photos: contentAr.gallery.photos.map((p) => ({ ...p })),
    },
    contact: {
      title: contentAr.contact.title,
      subtitle: contentAr.contact.subtitle,
      addressDisplay: contentAr.contact.items[0].value,
      phoneDisplay: contentAr.contact.items[1].value,
      whatsappNumber: WHATSAPP_NUMBER_PLACEHOLDER,
      hoursDisplay: contentAr.contact.items[4].value,
    },
  };
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [registrations, setRegistrations] =
    useState<RegistrationRecord[]>(initialRegistrations);
  const [settings, setSettings] = useState<SiteSettings>(() =>
    createDefaultSettings(),
  );

  const addRegistration = (
    item: Omit<RegistrationRecord, 'id' | 'createdAt' | 'status'>,
  ) => {
    const newRecord: RegistrationRecord = {
      ...item,
      id: `reg-${Date.now()}`,
      createdAt: 'الآن',
      status: 'جديد',
    };
    setRegistrations((prev) => [newRecord, ...prev]);
  };

  const updateRegistrationStatus = (id: string, status: RegistrationStatus) => {
    setRegistrations((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status } : row)),
    );
  };

  const updateSettings = (next: SiteSettings) => {
    setSettings(next);
  };

  const resetSettings = () => {
    setSettings(createDefaultSettings());
  };

  const buildWhatsAppLink = (message: string) => {
    const cleanNumber =
      settings.contact.whatsappNumber.replace(/[^\d]/g, '') ||
      WHATSAPP_NUMBER_PLACEHOLDER;
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <SiteDataContext.Provider
      value={{
        registrations,
        addRegistration,
        updateRegistrationStatus,
        settings,
        updateSettings,
        resetSettings,
        buildWhatsAppLink,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}
