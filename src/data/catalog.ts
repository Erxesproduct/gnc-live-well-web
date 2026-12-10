export type CategoryId =
  | 'all'
  | 'multivitamins'
  | 'sports'
  | 'omega'
  | 'beauty'
  | 'immunity'
  | 'wellness';

export interface Category {
  id: CategoryId;
  name: { mn: string; en: string };
  subtitle: { mn: string; en: string };
}

export interface Product {
  id: string;
  sku: string;
  category: Exclude<CategoryId, 'all'>;
  name: string;
  nameMn: string;
  subtitle: { mn: string; en: string };
  description: { mn: string; en: string };
  priceMnt: number;
  compareAtMnt?: number;
  servings: string;
  form: 'bottle' | 'tub' | 'dropper';
  accent: string;
  badge?: { mn: string; en: string };
  benefits: { mn: string[]; en: string[] };
  inStock: boolean;
  rating: number;
  reviews: number;
}

export const CATEGORIES: Category[] = [
  {
    id: 'all',
    name: { mn: 'Бүх бүтээгдэхүүн', en: 'All Products' },
    subtitle: { mn: 'АНУ-ын албан ёсны импорт', en: 'Official US imports' },
  },
  {
    id: 'multivitamins',
    name: { mn: 'Олон аминдэм', en: 'Multivitamins' },
    subtitle: { mn: 'Эрэгтэй, эмэгтэй өдөр тутмын', en: 'Daily men & women blends' },
  },
  {
    id: 'sports',
    name: { mn: 'Спорт & Уураг', en: 'Sports & Protein' },
    subtitle: { mn: 'Булчин, хүч чадал, сэргээлт', en: 'Performance & recovery' },
  },
  {
    id: 'omega',
    name: { mn: 'Омега & Зүрх судас', en: 'Omega & Heart' },
    subtitle: { mn: 'EPA / DHA ба CoQ-10', en: 'Purified fish oil & CoQ-10' },
  },
  {
    id: 'beauty',
    name: { mn: 'Гоо сайхан & Коллаген', en: 'Beauty & Collagen' },
    subtitle: { mn: 'Арьс, үс, хумсны тэжээл', en: 'Hair, skin & nails' },
  },
  {
    id: 'immunity',
    name: { mn: 'Дархлаа & D3', en: 'Immunity & D3' },
    subtitle: { mn: 'Өвлийн дархлаа дэмжигч', en: 'Year-round immune defense' },
  },
  {
    id: 'wellness',
    name: { mn: 'Нойр & Хоол боловсруулах', en: 'Sleep & Digestion' },
    subtitle: { mn: 'Пробиотик, магни, мелатонин', en: 'Probiotics, magnesium & rest' },
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'gnc-mega-men-90',
    sku: 'GNC-MM-090',
    category: 'multivitamins',
    name: 'GNC Mega Men® Multivitamin',
    nameMn: 'GNC Mega Men® Эрэгтэйчүүдийн олон аминдэм',
    subtitle: { mn: '90 шахмал · Клиник судалгаатай', en: '90 Caplets · Clinically Studied' },
    description: {
      mn: 'Эрэгтэйчүүдийн өдөр тутмын эрч хүч, дархлаа, булчингийн үйл ажиллагаа болон түрүү булчирхайн эрүүл мэндийг дэмжих 39 төрлийн шим тэжээлтэй иж бүрэн аминдэм.',
      en: 'Clinically studied men’s daily multivitamin with 39 essential nutrients supporting energy production, immune defense, muscle function, and overall vitality.',
    },
    priceMnt: 129000,
    compareAtMnt: 145000,
    servings: '45 хоног / 90 caplets',
    form: 'bottle',
    accent: '#1D4ED8',
    badge: { mn: 'Бестселлер', en: 'Best Seller' },
    benefits: {
      mn: ['Дархлаа ба антиоксидант хамгаалалт', 'Эрч хүч ба бодисын солилцоо дэмжинэ', 'Булчингийн үйл ажиллагаанд шаардлагатай B бүлгийн аминдэм'],
      en: ['Immune & antioxidant defense', 'Supports daily energy & metabolism', 'Packed with B-vitamins for muscle health'],
    },
    inStock: true,
    rating: 4.9,
    reviews: 184,
  },
  {
    id: 'gnc-womens-ultra-mega-90',
    sku: 'GNC-WUM-090',
    category: 'multivitamins',
    name: 'GNC Women’s Ultra Mega®',
    nameMn: 'GNC Women’s Ultra Mega® Эмэгтэйчүүдийн аминдэм',
    subtitle: { mn: '90 шахмал · Яс, арьс, дархлаа', en: '90 Caplets · Bone, Skin & Immunity' },
    description: {
      mn: 'Эмэгтэйчүүдийн ясны бат бөх байдал, төмөр, биотин болон өдөр тутмын дархлааг тэнцвэржүүлэх клиник баталгаатай олон аминдэм.',
      en: 'Tailored daily multivitamin formulated for women with calcium, vitamin D-3, iron, biotin, and antioxidants for bone strength, skin radiance, and energy.',
    },
    priceMnt: 129000,
    servings: '45 хоног / 90 caplets',
    form: 'bottle',
    accent: '#BE185D',
    badge: { mn: 'Хит сонголт', en: 'Top Rated' },
    benefits: {
      mn: ['Кальци + D3 ясны эрүүл мэндэд', 'Биотин ба коллагены нийлэгжилт дэмжинэ', 'Стресс ба ядаргаа бууруулах B комплекс'],
      en: ['Calcium + D3 for bone density', 'Biotin supports healthy hair & skin', 'B-complex for daily energy & stress'],
    },
    inStock: true,
    rating: 4.9,
    reviews: 216,
  },
  {
    id: 'gnc-pro-whey-chocolate',
    sku: 'GNC-PPW-2LB',
    category: 'sports',
    name: 'Pro Performance® 100% Whey Protein',
    nameMn: 'Pro Performance® 100% Шар сүүний уураг (Шоколад)',
    subtitle: { mn: '907г · 24г уураг · 5.5г BCAA', en: '2 lb · 24g Protein · 5.5g BCAA' },
    description: {
      mn: 'Бэлтгэлийн дараа булчингийн сэргээлт, өсөлтийг түргэсгэх түргэн шингэдэг 24г цэвэр шар сүүний уураг, цавуулаггүй.',
      en: 'Fast-digesting 24g whey protein isolate & concentrate blend with 5.5g naturally occurring BCAAs for lean muscle recovery. Gluten-free and banned-substance tested.',
    },
    priceMnt: 189000,
    compareAtMnt: 210000,
    servings: '25 уулт / 907g tub',
    form: 'tub',
    accent: '#D91E2A',
    badge: { mn: 'Бестселлер', en: 'Best Seller' },
    benefits: {
      mn: ['Нэг халбаганд 24г өндөр чанарын уураг', '5.5г BCAA булчин сэргээнэ', 'Амархан уусдаг, зөөлөн шоколадны амт'],
      en: ['24g high-quality protein per scoop', '5.5g BCAAs for muscle recovery', 'Smooth mixability & zero gluten'],
    },
    inStock: true,
    rating: 4.8,
    reviews: 142,
  },
  {
    id: 'gnc-creatine-monohydrate',
    sku: 'GNC-CRM-250',
    category: 'sports',
    name: 'Pro Performance® Creatine Monohydrate',
    nameMn: 'Pro Performance® Цэвэр Креатин Моногидрат',
    subtitle: { mn: '250г · Амтгүй · 50 уулт', en: '250g · Unflavored · 50 Servings' },
    description: {
      mn: 'Хүчний бэлтгэлийн гүйцэтгэл, тэсрэх хүч болон булчингийн эзлэхүүнийг нэмэгдүүлэх 5г микронжуулсан цэвэр креатин моногидрат.',
      en: '5g pure micronized creatine monohydrate per serving to fuel ATP energy, improve athletic performance, and support strength training.',
    },
    priceMnt: 89000,
    servings: '50 уулт / 250g',
    form: 'tub',
    accent: '#111317',
    benefits: {
      mn: ['100% цэвэр, нэмэлт чихэргүй', 'Хүч ба тэсвэрийг мэдэгдэхүйц нэмэгдүүлнэ', 'Уураг эсвэл устай холиход хялбар'],
      en: ['100% pure unflavored micronized powder', 'Supports explosive power & strength', 'Stacks easily with whey or pre-workout'],
    },
    inStock: true,
    rating: 4.9,
    reviews: 98,
  },
  {
    id: 'gnc-triple-strength-fish-oil',
    sku: 'GNC-TSFO-120',
    category: 'omega',
    name: 'Triple Strength Fish Oil 1000mg',
    nameMn: 'Гурвалсан хүчтэй Омега-3 Загасны тос',
    subtitle: { mn: '120 зөөлөн капсул · EPA 734мг + DHA 266мг', en: '120 Softgels · 1000mg EPA/DHA' },
    description: {
      mn: 'Зүрх судас, тархи, нүд болон үе мөчний эрүүл мэндийг дэмжих өндөр тунтай, мөнгөн уснаас бүрэн цэвэршүүлсэн Омега-3. Загасны эвгүй амт мэдрэгдэхгүй бүрхүүлтэй.',
      en: 'Enteric-coated high-potency Omega-3 delivering 1000mg EPA/DHA per softgel for heart, brain, eye, and joint health with no fishy burps.',
    },
    priceMnt: 158000,
    compareAtMnt: 175000,
    servings: '120 хоног / 120 softgels',
    form: 'bottle',
    accent: '#0284C7',
    badge: { mn: 'Эмчийн зөвлөмж', en: 'Clinical Dose' },
    benefits: {
      mn: ['Зүрх судас, холестерины тэнцвэр дэмжинэ', 'Загасны үнэр гаргахгүй enteric бүрхүүл', 'Хүнд металлаас 5 шаттай цэвэршүүлсэн'],
      en: ['Supports heart, brain & joint health', 'Enteric coated to prevent fishy burps', 'Purified from mercury & heavy metals'],
    },
    inStock: true,
    rating: 4.9,
    reviews: 163,
  },
  {
    id: 'gnc-coq10-200',
    sku: 'GNC-COQ-060',
    category: 'omega',
    name: 'GNC CoQ-10 200mg',
    nameMn: 'GNC Коэнзим Q10 200мг',
    subtitle: { mn: '60 зөөлөн капсул · Зүрхний эрч хүч', en: '60 Softgels · Heart & Cellular Energy' },
    description: {
      mn: 'Зүрхний булчингийн үйл ажиллагаа ба эсийн эрч хүчний үйлдвэрлэлийг дэмжих байгалийн гаралтай Коэнзим Q10.',
      en: 'Clinically proven Coenzyme Q-10 antioxidant that fuels cellular energy production and supports healthy cardiovascular function.',
    },
    priceMnt: 139000,
    servings: '60 хоног / 60 softgels',
    form: 'bottle',
    accent: '#EA580C',
    benefits: {
      mn: ['Зүрх судасны эрүүл мэндийг дэмжинэ', 'Эсийн түвшинд эрч хүч нэмэгдүүлнэ', 'Хүчтэй антиоксидант үйлчилгээтэй'],
      en: ['Supports cardiovascular wellness', 'Fuels cellular ATP energy', 'Potent antioxidant protection'],
    },
    inStock: true,
    rating: 4.8,
    reviews: 74,
  },
  {
    id: 'gnc-womens-collagen-peptides',
    sku: 'GNC-COL-280',
    category: 'beauty',
    name: 'GNC Women’s Collagen + Hyaluronic Acid',
    nameMn: 'GNC Коллаген Пептид + Гиалуроны хүчил',
    subtitle: { mn: '120 шахмал · I & III төрлийн коллаген', en: '120 Caplets · Type I & III Collagen' },
    description: {
      mn: 'Арьсны уян хатан чанар, чийгшил болон үс хумсны бат бөх байдлыг дотроос нь дэмжих гидролизжүүлсэн коллаген ба C аминдэм.',
      en: 'Hydrolyzed Type I & III collagen peptides combined with Hyaluronic Acid and Vitamin C to promote skin elasticity, hydration, and youthful glow.',
    },
    priceMnt: 149000,
    compareAtMnt: 165000,
    servings: '30 хоног / 120 caplets',
    form: 'bottle',
    accent: '#DB2777',
    badge: { mn: 'Шинэ', en: 'New Arrival' },
    benefits: {
      mn: ['Арьсны уян хатан байдал, чийгшлийг нэмнэ', 'Гиалуроны хүчил + C аминдэм агуулсан', 'Үс, хумсны ургалтыг дэмжинэ'],
      en: ['Promotes skin elasticity & hydration', 'Enriched with Hyaluronic Acid & Vitamin C', 'Nourishes hair & nail strength'],
    },
    inStock: true,
    rating: 4.9,
    reviews: 129,
  },
  {
    id: 'gnc-hair-skin-nails',
    sku: 'GNC-HSN-060',
    category: 'beauty',
    name: 'Women’s Hair, Skin & Nails Formula',
    nameMn: 'Үс, Арьс, Хумсны Биотин 3000мкг Формула',
    subtitle: { mn: '60 шахмал · Биотин 3000мкг + Лютеин', en: '60 Caplets · 3000mcg Biotin + Lutein' },
    description: {
      mn: 'Биотин 3000мкг, лютеин, амин хүчил болон антиоксидантуудаар баяжуулсан гоо сайхны өдөр тутмын иж бүрэн найрлага.',
      en: 'Beauty-from-within formula featuring 3,000 mcg Biotin, Lutein, and antioxidants to support lustrous hair, radiant skin, and strong nails.',
    },
    priceMnt: 84000,
    servings: '30 хоног / 60 caplets',
    form: 'bottle',
    accent: '#9333EA',
    benefits: {
      mn: ['3000мкг Биотин үс уналтыг багасгана', 'Лютеин арьсны чийгийг хадгална', 'Антиоксидант хөгшрөлтөөс хамгаална'],
      en: ['3000mcg Biotin for thicker hair', 'Lutein supports skin hydration', 'Antioxidants protect against free radicals'],
    },
    inStock: true,
    rating: 4.7,
    reviews: 91,
  },
  {
    id: 'gnc-vitamin-d3-5000',
    sku: 'GNC-VD3-180',
    category: 'immunity',
    name: 'GNC Vitamin D-3 5000 IU',
    nameMn: 'GNC Витамин D-3 5000 IU',
    subtitle: { mn: '180 зөөлөн капсул · 6 сарын хэрэглээ', en: '180 Softgels · 6-Month Supply' },
    description: {
      mn: 'Монголын эрс тэс уур амьсгал, өвлийн улиралд зайлшгүй шаардлагатай өндөр шингэцтэй D-3 аминдэм. Дархлаа, яс болон шүдний эрүүл мэндийг дэмжинэ.',
      en: 'High-potency 5000 IU Vitamin D-3 essential for Mongolia’s long winters. Supports calcium absorption, bone density, and resilient immunity.',
    },
    priceMnt: 79000,
    servings: '180 хоног / 180 softgels',
    form: 'bottle',
    accent: '#D97706',
    badge: { mn: 'Өвлийн №1', en: 'Winter Essential' },
    benefits: {
      mn: ['Нэг сав нь бүтэн 6 сарын хэрэглээ', 'Кальцийн шимэгдэлтийг дээд зэргээр дэмжинэ', 'Дархлааны системийг идэвхжүүлнэ'],
      en: ['Full 6-month supply in one bottle', 'Maximizes calcium absorption', 'Strengthens daily immune defense'],
    },
    inStock: true,
    rating: 5.0,
    reviews: 245,
  },
  {
    id: 'gnc-vitamin-c-1000',
    sku: 'GNC-VC-100',
    category: 'immunity',
    name: 'Vitamin C 1000mg + Rose Hips',
    nameMn: 'Витамин C 1000мг + Нохойн хошуу',
    subtitle: { mn: '100 шахмал · Удаан задардаг', en: '100 Caplets · Timed-Release' },
    description: {
      mn: 'Нохойн хошууны хандтай, биед аажмаар шингэдэг 1000мг C аминдэм. Ханиад томууны улиралд дархлааг тогтвортой дэмжинэ.',
      en: 'Timed-release 1000mg Vitamin C enriched with Rose Hips for sustained antioxidant and immune protection throughout the day.',
    },
    priceMnt: 64000,
    servings: '100 хоног / 100 caplets',
    form: 'bottle',
    accent: '#F59E0B',
    benefits: {
      mn: ['Удаан задардаг тул өдрийн турш үйлчилнэ', 'Нохойн хошууны биофлавоноидтой', 'Коллагены нийлэгжилтийг дэмжинэ'],
      en: ['Timed-release for all-day absorption', 'With Rose Hips bioflavonoids', 'Supports natural collagen production'],
    },
    inStock: true,
    rating: 4.8,
    reviews: 112,
  },
  {
    id: 'gnc-probiotic-25b',
    sku: 'GNC-PRB-030',
    category: 'wellness',
    name: 'Probiotic Complex 25 Billion CFU',
    nameMn: 'Пробиотик Комплекс 25 Тэрбум CFU',
    subtitle: { mn: '30 капсул · Хөргөгч шаардахгүй', en: '30 Capsules · Guaranteed Potency' },
    description: {
      mn: 'Гэдэсний ашигтай бичил биетийг тэнцвэржүүлж, хоол боловсруулалт болон дархлааг сайжруулах 25 тэрбум амьд бактеритай пробиотик.',
      en: 'Clinically studied multi-strain probiotic delivering 25 billion live, active cultures for digestive comfort and gut-immune balance.',
    },
    priceMnt: 115000,
    servings: '30 хоног / 30 capsules',
    form: 'bottle',
    accent: '#15803D',
    benefits: {
      mn: ['Олон омгийн 25 тэрбум амьд бактери', 'Хоол боловсруулалт ба гэдэсний орчныг тэнцвэржүүлнэ', 'Хөргөгчид хадгалах шаардлагагүй'],
      en: ['25 billion live multi-strain cultures', 'Supports digestive & immune balance', 'Shelf-stable, no refrigeration needed'],
    },
    inStock: true,
    rating: 4.8,
    reviews: 83,
  },
  {
    id: 'gnc-magnesium-glycinate',
    sku: 'GNC-MAG-090',
    category: 'wellness',
    name: 'Magnesium 250mg + Calm Sleep',
    nameMn: 'Магни 250мг · Тайван нойр & Мэдрэл',
    subtitle: { mn: '90 шахмал · Булчин ба мэдрэл', en: '90 Caplets · Muscle & Nerve Relaxation' },
    description: {
      mn: 'Мэдрэлийн ядаргаа тайлж, гүн нойрсолт болон булчингийн агшилтыг суллахад туслах өндөр шингэцтэй магни.',
      en: 'Essential daily magnesium supporting restful sleep, nervous system calm, muscle relaxation, and healthy bone mineralization.',
    },
    priceMnt: 72000,
    servings: '90 хоног / 90 caplets',
    form: 'bottle',
    accent: '#4F46E5',
    benefits: {
      mn: ['Тайван, гүн нойрыг дэмжинэ', 'Булчин татах, ядрахаас сэргийлнэ', 'Мэдрэлийн системийн ачааллыг бууруулна'],
      en: ['Promotes deep, restful sleep', 'Relieves muscle tension & fatigue', 'Calms the nervous system naturally'],
    },
    inStock: true,
    rating: 4.9,
    reviews: 106,
  },
];
