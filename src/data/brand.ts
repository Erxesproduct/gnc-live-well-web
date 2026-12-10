export type Locale = 'mn' | 'en';

export const BRAND = {
  name: 'GNC Live Well',
  country: 'Mongolia',
  phone: '7227-7220',
  email: 'info@gnc.mn',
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
      code: 'GNC-003',
      name: { mn: 'Урт цагаан салбар', en: 'Urt Tsagaan Branch' },
      address: {
        mn: 'Чингэлтэй дүүрэг, Жуулчны гудамж, Урт цагаан GNC-003',
        en: 'Juulchin St, Chingeltei District, Urt Tsagaan GNC-003',
      },
      hours: '10:00 – 20:30',
    },
    {
      code: 'GNC-015',
      name: { mn: 'Гурван гал салбар', en: 'Gurvan Gal Branch' },
      address: {
        mn: 'Хан-Уул дүүрэг, Гурван гал худалдааны төв GNC-015',
        en: 'Gurvan Gal Shopping Center, Khan-Uul District GNC-015',
      },
      hours: '10:00 – 21:00',
    },
    {
      code: 'GNC-022',
      name: { mn: 'Наадам Центр салбар', en: 'Naadam Center Branch' },
      address: {
        mn: 'Хан-Уул дүүрэг, Наадам Центр 1-р давхар GNC-022',
        en: 'Naadam Center 1F, Khan-Uul District GNC-022',
      },
      hours: '10:00 – 21:00',
    },
  ],
  broadcasts: [
    {
      id: 'winter-sale',
      tag: { mn: 'ШУУД ЗАРЛАЛ', en: 'LIVE PROMO' },
      title: {
        mn: 'Өвлийн дархлаа & Спорт багц 20% хүртэл хямдарлаа',
        en: 'Up to 20% Off Winter Immunity & Sports Essentials',
      },
      summary: {
        mn: 'Mega Men, Whey 2.0, Premier Collagen болон Vitamin D-3 бүтээгдэхүүнүүд хязгаартай хугацаанд хямдралтай.',
        en: 'Limited-time savings on Mega Men, Whey 2.0, Premier Collagen, and Vitamin D-3.',
      },
      href: '/products?sale=true',
      external: false,
      cta: { mn: 'Хямдрал үзэх', en: 'Shop Sale' },
    },
    {
      id: 'new-drop',
      tag: { mn: 'ШИНЭ ИРЭЛТ', en: 'THE DROP' },
      title: {
        mn: 'Beyond Raw® LIT V2 & Creatine HCl 189 шинээр ирлээ',
        en: 'Beyond Raw® LIT V2 & Creatine HCl 189 Now in Stock',
      },
      summary: {
        mn: 'Бэлтгэлийн эрч хүч, хүч чадлыг дээд түвшинд хүргэх GNC-ийн шилдэг цувралууд Монголд.',
        en: 'Clinical-dose pre-workout and high-absorption creatine freshly restocked in Ulaanbaatar.',
      },
      href: '/products?category=sports',
      external: false,
      cta: { mn: 'Спорт ангилал', en: 'Explore Sports' },
    },
    {
      id: 'yt-broadcast',
      tag: { mn: 'ВИДЕО НЭВТРҮҮЛЭГ', en: 'BROADCAST' },
      title: {
        mn: 'GNC Live Well — Хоол тэжээлийн зөвлөгөө & шинэ бичлэгүүд',
        en: 'GNC Live Well — Nutrition Guides & Official Broadcasts',
      },
      summary: {
        mn: 'Аминдэм, уургийг хэрхэн зөв хослуулж хэрэглэх талаар албан ёсны YouTube сувгаас үзээрэй.',
        en: 'Watch expert supplement guides, workout nutrition tips, and product breakdowns on @gnc.',
      },
      href: 'https://www.youtube.com/@gnc',
      external: true,
      cta: { mn: 'YouTube үзэх', en: 'Watch on YouTube' },
    },
  ],
} as const;
