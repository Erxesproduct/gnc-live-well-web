export type Locale = 'mn' | 'en';

export const BRAND = {
  name: 'GNC Live Well',
  country: 'Mongolia',
  tagline: {
    mn: 'Эрүүл амьдралын шинжлэх ухаанч сонголт',
    en: 'Science-Backed Nutrition. Live Well Every Day.',
  },
  social: [
    {
      id: 'facebook',
      label: 'Facebook',
      handle: '@gncmongolia',
      href: 'https://www.facebook.com/gncmongolia',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@gnc_mongolia',
      href: 'https://www.instagram.com/gnc_mongolia/',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      handle: '@gnc',
      href: 'https://www.youtube.com/@gnc',
    },
  ],
  stores: [
    {
      name: { mn: 'Шангри-Ла Молл салбар', en: 'Shangri-La Mall Flagship' },
      address: {
        mn: 'Сүхбаатар дүүрэг, Олимпийн гудамж 19А, 1-р давхар',
        en: '19A Olympic St, Sukhbaatar District, 1F',
      },
      hours: '10:00 – 21:00',
    },
    {
      name: { mn: 'Улсын Их Дэлгүүр салбар', en: 'State Department Store' },
      address: {
        mn: 'Чингэлтэй дүүрэг, Энхтайвны өргөн чөлөө, 1-р давхар',
        en: 'Peace Avenue, Chingeltei District, 1F',
      },
      hours: '09:30 – 21:30',
    },
    {
      name: { mn: 'И-Март Хан-Уул салбар', en: 'Emart Khan-Uul Branch' },
      address: {
        mn: 'Хан-Уул дүүрэг, Чингисийн өргөн чөлөө, 1-р давхар',
        en: 'Chinggis Avenue, Khan-Uul District, 1F',
      },
      hours: '09:00 – 22:00',
    },
  ],
} as const;
