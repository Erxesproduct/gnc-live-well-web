export type CategoryId =
  | 'all'
  | 'sports'
  | 'multivitamins'
  | 'collagen'
  | 'herbal'
  | 'weight'
  | 'omega'
  | 'wellness';

export interface Category {
  id: CategoryId;
  name: { mn: string; en: string };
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
  { id: 'all', name: { mn: 'Бүх бүтээгдэхүүн', en: 'All Products' } },
  { id: 'sports', name: { mn: 'Уураг & Спорт', en: 'Protein & Sport' } },
  { id: 'multivitamins', name: { mn: 'Витамин & Мултивитамин', en: 'Vitamins' } },
  { id: 'collagen', name: { mn: 'Коллаген & Гоо сайхан', en: 'Collagen & Beauty' } },
  { id: 'herbal', name: { mn: 'Ургамлын ханд', en: 'Herbal & Natural' } },
  { id: 'weight', name: { mn: 'Жин менежмент', en: 'Weight Management' } },
  { id: 'omega', name: { mn: 'Омега, Зүрх & Тархи', en: 'Omega & Brain' } },
  { id: 'wellness', name: { mn: 'Хоол боловсруулах & Нойр', en: 'Digestion & Sleep' } },
];

export const PRODUCTS: Product[] = [
  // --- SPORTS & PROTEIN ---
  {
    id: 'gnc-whey-2-vanilla',
    sku: 'GNC-WH2-VAN',
    category: 'sports',
    name: 'GNC Pro Performance® 100% Whey 2.0 - Vanilla Cream',
    nameMn: 'Pro Performance® 100% Whey 2.0 (Ваниль)',
    subtitle: { mn: '907г · 24г уураг · 5.5г BCAA', en: '2 lb · 24g Protein · 5.5g BCAA' },
    description: {
      mn: 'Булчингийн сэргээлт, цэвэр өсөлтийг дэмжих түргэн шингэдэг 24г шар сүүний уураг.',
      en: 'Fast-digesting 24g whey protein blend with 5.5g BCAAs for daily muscle recovery.',
    },
    priceMnt: 169000,
    compareAtMnt: 199000,
    servings: '25 servings',
    form: 'tub',
    accent: '#D91E2A',
    badge: { mn: 'Хямдрал', en: 'Sale' },
    benefits: {
      mn: ['24г цэвэр уураг + 5.5г BCAA', 'Цавуулаггүй, хялбар уусна', 'Зөөлөн ванилийн амт'],
      en: ['24g protein + 5.5g BCAAs', 'Gluten-free, smooth mixability', 'Classic Vanilla Cream flavor'],
    },
    inStock: true,
    rating: 4.9,
    reviews: 168,
  },
  {
    id: 'gnc-pure-isolate-choc',
    sku: 'GNC-ISO-CHC',
    category: 'sports',
    name: 'Pure Isolate Whey Protein - Chocolate Frosting',
    nameMn: 'Pure Isolate Whey Protein (Шоколад)',
    subtitle: { mn: '907г · 25г цэвэр изолят · Бага нүүрс ус', en: '2 lb · 25g Isolate · Low Carb' },
    description: {
      mn: 'Илүүдэл өөх, нүүрс уснаас шүүсэн 25г цэвэр изолят уураг. Жин хасах болон цэвэр булчин нэмэхэд тохиромжтой.',
      en: 'Ultra-filtered 25g whey protein isolate with minimal fat and carbs for lean muscle support.',
    },
    priceMnt: 215000,
    compareAtMnt: 245000,
    servings: '28 servings',
    form: 'tub',
    accent: '#7C2D12',
    badge: { mn: 'Хямдрал', en: 'Sale' },
    benefits: {
      mn: ['25г цэвэр Whey Isolate', 'Лактоз багатай, түргэн шингэнэ', 'Шоколадны баялаг амт'],
      en: ['25g pure whey isolate', 'Low lactose & fast absorption', 'Rich Chocolate Frosting taste'],
    },
    inStock: true,
    rating: 4.9,
    reviews: 124,
  },
  {
    id: 'gnc-pro-bulk-1340',
    sku: 'GNC-BLK-1340',
    category: 'sports',
    name: 'Pro Bulk 1340 Mass Gainer Protein',
    nameMn: 'Pro Bulk 1340 Массны уураг',
    subtitle: { mn: '1340 ккал · 50г уураг · Жин ба булчин', en: '1340 Cal · 50g Protein · Mass Gainer' },
    description: {
      mn: 'Булчингийн болон биеийн ерөнхий масс нэмэгдүүлэх өндөр илчлэгтэй, 50г уурагтай массны уураг.',
      en: 'High-calorie mass gainer delivering 1,340 calories and 50g protein for healthy weight and muscle gain.',
    },
    priceMnt: 229000,
    servings: '16 servings',
    form: 'tub',
    accent: '#18181B',
    benefits: {
      mn: ['50г уураг + 1340 ккал', 'BCAA ба креатин нэмэлттэй', 'Жин нэмэхэд хамгийн үр дүнтэй'],
      en: ['50g protein + 1340 calories', 'Enhanced with BCAAs & creatine', 'Ideal for hardgainers'],
    },
    inStock: true,
    rating: 4.8,
    reviews: 89,
  },
  {
    id: 'beyond-raw-lit-v2',
    sku: 'GNC-LIT-V2W',
    category: 'sports',
    name: 'Beyond Raw® LIT V2 Pre-Workout - Watermelon',
    nameMn: 'Beyond Raw® LIT V2 Судас тэлэгч (Тарвас)',
    subtitle: { mn: '30 уулт · 250мг кафейн · L-Citrulline', en: '30 Servings · Clinical Pre-Workout' },
    description: {
      mn: 'Бэлтгэлийн үеийн эрч хүч, анхаарал төвлөрөл болон цусны эргэлтийг дээд зэргээр дэмжих клиник тунтай пре-воркаут.',
      en: 'Clinically dosed pre-workout with L-Citrulline, Beta-Alanine, and 250mg caffeine for intense focus and pumps.',
    },
    priceMnt: 159000,
    compareAtMnt: 185000,
    servings: '30 servings',
    form: 'tub',
    accent: '#E11D48',
    badge: { mn: 'Хямдрал', en: 'Sale' },
    benefits: {
      mn: ['Тэсрэх хүч ба анхаарал төвлөрөл', 'L-Citrulline судас тэлнэ', 'Сэргэг тарвасны амт'],
      en: ['Explosive energy & mental focus', 'L-Citrulline for nitric oxide pumps', 'Refreshing Watermelon flavor'],
    },
    inStock: true,
    rating: 4.9,
    reviews: 112,
  },
  {
    id: 'gnc-creatine-monohydrate',
    sku: 'GNC-CRM-250',
    category: 'sports',
    name: 'GNC Creatine Monohydrate',
    nameMn: 'GNC Цэвэр Креатин Моногидрат',
    subtitle: { mn: '250г · Амтгүй · 50 уулт', en: '250g · Unflavored · 50 Servings' },
    description: {
      mn: 'Хүчний бэлтгэлийн гүйцэтгэл, тэсрэх хүч болон булчингийн эзлэхүүнийг нэмэгдүүлэх 5г цэвэр креатин.',
      en: '5g pure micronized creatine monohydrate to fuel ATP energy and athletic strength.',
    },
    priceMnt: 89000,
    servings: '50 servings',
    form: 'tub',
    accent: '#111317',
    benefits: {
      mn: ['100% цэвэр, нэмэлт чихэргүй', 'Хүч ба тэсвэрийг нэмэгдүүлнэ', 'Уурагтай холиход хялбар'],
      en: ['100% pure unflavored powder', 'Supports explosive power', 'Stacks easily with whey'],
    },
    inStock: true,
    rating: 4.9,
    reviews: 134,
  },
  {
    id: 'gnc-creatine-hcl-189',
    sku: 'GNC-HCL-189',
    category: 'sports',
    name: 'Creatine HCl 189 - 120 Days',
    nameMn: 'Creatine HCl 189 (120 хоног)',
    subtitle: { mn: '120 хоног · Өндөр шингэцтэй шахмал', en: '120 Days · High-Absorption Caplets' },
    description: {
      mn: 'Энгийн креатинаас илүү хурдан шингэдэг, ус хуримтлуулахгүй дэвшилтэт Creatine HCl 189.',
      en: 'Concentrated Creatine HCl engineered for superior bioavailability with smaller daily servings.',
    },
    priceMnt: 148000,
    servings: '120 days',
    form: 'bottle',
    accent: '#B91C1C',
    badge: { mn: 'Шинэ', en: 'New' },
    benefits: {
      mn: ['Өндөр шингэцтэй PEG-Creatine', 'Бүтэн 4 сарын хэрэглээ', 'Гэдэс дүүргэхгүй'],
      en: ['Enhanced absorption formula', 'Full 4-month supply', 'No loading phase or bloating'],
    },
    inStock: true,
    rating: 4.8,
    reviews: 67,
  },
  {
    id: 'gnc-l-glutamine-5000',
    sku: 'GNC-GLU-5000',
    category: 'sports',
    name: 'L-Glutamine 5000mg Powder',
    nameMn: 'L-Glutamine 5000мг Нөхөн сэргээлт',
    subtitle: { mn: '90 уулт · Булчин сэргээх амин хүчил', en: '90 Servings · Muscle Recovery' },
    description: {
      mn: 'Хүнд бэлтгэлийн дараа булчингийн задралаас хамгаалж, нөхөн сэргэлтийг хурдасгах 5000мг L-Глютамин.',
      en: '5000mg pure L-Glutamine powder to fuel muscle recovery and immune resilience after training.',
    },
    priceMnt: 112000,
    servings: '90 servings',
    form: 'tub',
    accent: '#334155',
    benefits: {
      mn: ['Бэлтгэлийн дараах булчингийн сэргээлт', 'Амтгүй тул дурын ундаатай холино', '90 удаагийн хэрэглээ'],
      en: ['Accelerates post-workout recovery', 'Unflavored & easy to mix', '90 full servings'],
    },
    inStock: true,
    rating: 4.8,
    reviews: 58,
  },

  // --- MULTIVITAMINS & VITAMINS ---
  {
    id: 'gnc-mega-men-sport',
    sku: 'GNC-MMS-090',
    category: 'multivitamins',
    name: 'Mega Men® Sport Multivitamin',
    nameMn: 'Mega Men® Sport Эрэгтэйчүүдийн аминдэм',
    subtitle: { mn: '90 шахмал · 45 хоног · Спорт & Эрч хүч', en: '90 Caplets · Performance & Energy' },
    description: {
      mn: 'Идэвхтэй амьдралын хэв маягтай эрэгтэйчүүдийн булчин, эрч хүч, дархлааг дэмжих клиник баталгаатай мултивитамин.',
      en: 'Clinically studied sports multivitamin for active men with BCAAs, antioxidants, and B-vitamins.',
    },
    priceMnt: 119000,
    compareAtMnt: 142000,
    servings: '45 days',
    form: 'bottle',
    accent: '#1D4ED8',
    badge: { mn: 'Хямдрал', en: 'Sale' },
    benefits: {
      mn: ['Булчин ба гүйцэтгэлийг дэмжинэ', 'Дархлаа ба антиоксидант хамгаалалт', 'Өдөр тутмын эрч хүч'],
      en: ['Supports muscle performance', 'Immune & antioxidant defense', 'Daily energy production'],
    },
    inStock: true,
    rating: 4.9,
    reviews: 194,
  },
  {
    id: 'gnc-mega-men-energy-180',
    sku: 'GNC-MME-180',
    category: 'multivitamins',
    name: 'Mega Men® Energy & Metabolism',
    nameMn: 'Mega Men® Energy & Metabolism (180ш)',
    subtitle: { mn: '180 шахмал · 90 хоног · Бодисын солилцоо', en: '180 Caplets · 90-Day Supply' },
    description: {
      mn: 'Бодисын солилцоог идэвхжүүлж, өдрийн турш ядаргаагүй эрч хүчтэй байлгах 3 сарын хэрэглээтэй эрэгтэйчүүдийн мултивитамин.',
      en: '90-day supply men’s multivitamin formulated to boost calorie burning, energy, and mental alertness.',
    },
    priceMnt: 179000,
    servings: '90 days',
    form: 'bottle',
    accent: '#2563EB',
    benefits: {
      mn: ['Бүтэн 3 сарын хэрэглээ', 'Илчлэг шатаалт ба бодисын солилцоо', '39 төрлийн аминдэм, эрдэс'],
      en: ['Full 3-month supply', 'Supports metabolism & energy', '39 essential vitamins & minerals'],
    },
    inStock: true,
    rating: 4.9,
    reviews: 141,
  },
  {
    id: 'gnc-womens-ultra-mega-90',
    sku: 'GNC-WUM-090',
    category: 'multivitamins',
    name: 'Women’s Ultra Mega® Multivitamin',
    nameMn: 'Women’s Ultra Mega® Эмэгтэйчүүдийн аминдэм',
    subtitle: { mn: '90 шахмал · 45 хоног · Яс, арьс, дархлаа', en: '90 Caplets · Bone, Skin & Immunity' },
    description: {
      mn: 'Эмэгтэйчүүдийн ясны бат бөх байдал, төмөр, биотин болон дархлааг тэнцвэржүүлэх клиник баталгаатай мултивитамин.',
      en: 'Tailored daily multivitamin for women with calcium, vitamin D-3, iron, biotin, and antioxidants.',
    },
    priceMnt: 119000,
    compareAtMnt: 139000,
    servings: '45 days',
    form: 'bottle',
    accent: '#BE185D',
    badge: { mn: 'Хямдрал', en: 'Sale' },
    benefits: {
      mn: ['Кальци + D3 ясны эрүүл мэндэд', 'Биотин арьс, үс дэмжинэ', 'Ядаргаа бууруулах B комплекс'],
      en: ['Calcium + D3 for bone density', 'Biotin for healthy hair & skin', 'B-complex for daily vitality'],
    },
    inStock: true,
    rating: 4.9,
    reviews: 216,
  },
  {
    id: 'gnc-womens-prenatal-120',
    sku: 'GNC-PRE-120',
    category: 'multivitamins',
    name: 'GNC Women’s Prenatal Formula with Iron',
    nameMn: 'Жирэмсэн эхчүүдийн төмөртэй витамин (120ш)',
    subtitle: { mn: '120 шахмал · 60 хоног · Фолийн хүчил + Төмөр', en: '120 Caplets · Folate & Iron' },
    description: {
      mn: 'Жирэмсэн болон хөхүүл эхчүүдийн эх, ургийн эрүүл өсөлтийг дэмжих фолийн хүчил 1000мкг, төмөр, кальцитай иж бүрэн аминдэм.',
      en: 'Complete prenatal nutrition with 1000mcg folic acid, iron, and calcium supporting mom and baby.',
    },
    priceMnt: 109000,
    servings: '60 days',
    form: 'bottle',
    accent: '#EC4899',
    benefits: {
      mn: ['Фолийн хүчил 1000мкг + Төмөр', 'Ясны хөгжилд шаардлагатай кальци', '60 хоногийн иж бүрэн хэрэглээ'],
      en: ['1000mcg Folic Acid + Iron', 'Calcium for healthy bone growth', '60-day complete supply'],
    },
    inStock: true,
    rating: 5.0,
    reviews: 108,
  },
  {
    id: 'gnc-milestones-teen',
    sku: 'GNC-TEN-120',
    category: 'multivitamins',
    name: 'GNC Milestones® Teen Multivitamin (12–17)',
    nameMn: 'GNC Milestones® Өсвөр насны мултивитамин (12–17)',
    subtitle: { mn: '120 шахмал · Өсөлт, ой тогтоолт, дархлаа', en: '120 Caplets · Growth & Focus' },
    description: {
      mn: '12–17 насны өсвөр насны хүүхдийн өсөлт хөгжилт, хичээлийн ачаалал, дархлаа болон арьсны эрүүл мэндийг дэмжинэ.',
      en: 'Specifically formulated for teens 12–17 to support growth, energy, clear skin, and immune defense.',
    },
    priceMnt: 95000,
    servings: '60 days',
    form: 'bottle',
    accent: '#0D9488',
    benefits: {
      mn: ['Өсөлт ба ясны хөгжлийг дэмжинэ', 'Хичээлийн анхаарал, эрч хүч', 'Дархлаа дэмжих C, D3, Цайр'],
      en: ['Supports healthy teen growth', 'Daily energy & school focus', 'Immunity with C, D3 & Zinc'],
    },
    inStock: true,
    rating: 4.9,
    reviews: 77,
  },
  {
    id: 'gnc-vitamin-d3-5000',
    sku: 'GNC-VD3-180',
    category: 'multivitamins',
    name: 'GNC Vitamin D-3 5000 IU',
    nameMn: 'GNC Витамин D-3 5000 IU (180ш)',
    subtitle: { mn: '180 ширхэг · 6 сарын хэрэглээ · Дархлаа & Яс', en: '180 Tablets · 6-Month Supply' },
    description: {
      mn: 'Монголын өвлийн улиралд зайлшгүй шаардлагатай өндөр тунтай D-3 аминдэм. Дархлаа болон кальцийн шимэгдэлтийг дэмжинэ.',
      en: 'High-potency 5000 IU Vitamin D-3 essential for Mongolia’s winters—supports bones and immunity.',
    },
    priceMnt: 69000,
    compareAtMnt: 84000,
    servings: '180 days',
    form: 'bottle',
    accent: '#D97706',
    badge: { mn: 'Хямдрал', en: 'Sale' },
    benefits: {
      mn: ['Бүтэн 6 сарын хэрэглээ', 'Кальцийн шимэгдэлтийг нэмэгдүүлнэ', 'Дархлааны системийг бэхжүүлнэ'],
      en: ['Full 6-month supply', 'Enhances calcium absorption', 'Strengthens immune defense'],
    },
    inStock: true,
    rating: 5.0,
    reviews: 256,
  },
  {
    id: 'gnc-zinc-30',
    sku: 'GNC-ZNC-100',
    category: 'multivitamins',
    name: 'GNC Zinc 30mg (Цайр)',
    nameMn: 'GNC Цайр (Zinc) 30мг (100ш)',
    subtitle: { mn: '100 шахмал · Дархлаа & Арьс', en: '100 Tablets · Immunity & Skin' },
    description: {
      mn: 'Дархлааны эсийн үйл ажиллагаа, арьсны нөхөн төлжилт болон дааврын тэнцвэрийг дэмжих 30мг цэвэр цайр.',
      en: 'Essential 30mg Zinc supporting immune health, skin repair, and cellular metabolism.',
    },
    priceMnt: 49000,
    servings: '100 days',
    form: 'bottle',
    accent: '#0284C7',
    benefits: {
      mn: ['Дархлааг хурдан дэмжинэ', 'Арьс, үсний эрүүл мэндэд тустай', '100 хоногийн хэрэглээ'],
      en: ['Supports immune cell function', 'Promotes clear skin & repair', '100-day value bottle'],
    },
    inStock: true,
    rating: 4.8,
    reviews: 95,
  },

  // --- COLLAGEN & BEAUTY ---
  {
    id: 'gnc-premier-collagen-powder',
    sku: 'GNC-PCP-028',
    category: 'collagen',
    name: 'GNC Premier Collagen Powder - Unflavored',
    nameMn: 'GNC Premier Нунтаг Коллаген (Амтгүй)',
    subtitle: { mn: '28 уулт · 10г Коллаген Пептид · I & III төрөл', en: '28 Servings · 10g Collagen Peptides' },
    description: {
      mn: 'Кофе, цай эсвэл усанд амархан уусдаг амтгүй цэвэр коллаген пептид. Арьсны уян хатан чанар, үс хумс болон үе мөчийг тэжээнэ.',
      en: 'Unflavored hydrolyzed Type I & III collagen peptides that dissolve effortlessly into coffee, tea, or smoothies.',
    },
    priceMnt: 139000,
    compareAtMnt: 165000,
    servings: '28 servings',
    form: 'tub',
    accent: '#DB2777',
    badge: { mn: 'Хямдрал', en: 'Sale' },
    benefits: {
      mn: ['Нэг халбаганд 10г цэвэр коллаген', 'Арьсны чийгшил, үрчлээний эсрэг', 'Амт, үнэргүй — халуун, хүйтэн ундаанд уусна'],
      en: ['10g pure collagen peptides per scoop', 'Supports radiant, hydrated skin', 'Mixes cleanly in hot or cold drinks'],
    },
    inStock: true,
    rating: 4.9,
    reviews: 154,
  },
  {
    id: 'gnc-hair-skin-nails',
    sku: 'GNC-HSN-060',
    category: 'collagen',
    name: 'Women’s Hair, Skin & Nails Formula',
    nameMn: 'Үс, Арьс, Хумсны Биотин 3000мкг Формула',
    subtitle: { mn: '60 шахмал · Биотин 3000мкг + Лютеин', en: '60 Caplets · 3000mcg Biotin + Lutein' },
    description: {
      mn: 'Биотин 3000мкг, лютеин болон антиоксидантуудаар баяжуулсан үс, арьс, хумсны гоо сайхны иж бүрэн найрлага.',
      en: 'Beauty-from-within formula with 3000mcg Biotin, Lutein, and antioxidants for hair, skin, and nails.',
    },
    priceMnt: 84000,
    servings: '30 days',
    form: 'bottle',
    accent: '#9333EA',
    benefits: {
      mn: ['Үс уналтыг багасгаж ургалт дэмжинэ', 'Лютеин арьсны чийгийг хадгална', 'Хумсыг бэхжүүлнэ'],
      en: ['3000mcg Biotin for thicker hair', 'Lutein supports skin elasticity', 'Strengthens brittle nails'],
    },
    inStock: true,
    rating: 4.8,
    reviews: 110,
  },

  // --- HERBAL & NATURAL ---
  {
    id: 'gnc-milk-thistle-1300',
    sku: 'GNC-MTH-060',
    category: 'herbal',
    name: 'Milk Thistle (Силимарин) 1300mg',
    nameMn: 'Элэг хамгаалах Силимарин (Milk Thistle) 1300мг',
    subtitle: { mn: '60 шахмал · Элэг цэвэрлэх, хоргүйжүүлэх', en: '60 Caplets · Liver Support & Detox' },
    description: {
      mn: 'Элэгний эсийг хамгаалж, хоргүйжүүлэх үйл ажиллагааг дэмжих өндөр тунтай 1300мг Силимарин ургамлын ханд.',
      en: 'High-potency 1300mg Milk Thistle herbal extract formulated to support liver health and natural detoxification.',
    },
    priceMnt: 98000,
    compareAtMnt: 115000,
    servings: '60 days',
    form: 'bottle',
    accent: '#15803D',
    badge: { mn: 'Хямдрал', en: 'Sale' },
    benefits: {
      mn: ['Элэгний үйл ажиллагааг хамгаална', 'Хоргүйжүүлэх антиоксидант үйлчилгээ', '60 хоногийн хэрэглээ'],
      en: ['Supports healthy liver function', 'Natural antioxidant detox', '60-day concentrated supply'],
    },
    inStock: true,
    rating: 4.9,
    reviews: 132,
  },
  {
    id: 'gnc-ashwagandha-1000',
    sku: 'GNC-ASH-060',
    category: 'herbal',
    name: 'GNC Herbal Plus® Ashwagandha 1000mg',
    nameMn: 'Ашваганда (Ashwagandha) 1000мг',
    subtitle: { mn: '60 капсул · Стресс тайлах & Тайван байдал', en: '60 Capsules · Stress & Mood Support' },
    description: {
      mn: 'Стрессийн даавар (кортизол)-ыг тэнцвэржүүлж, сэтгэл санааг тайвшруулж, өдрийн эрч хүчийг хадгалах адаптоген ургамал.',
      en: 'Standardized adaptogenic Ashwagandha root extract to help manage stress, calm mood, and support focus.',
    },
    priceMnt: 89000,
    servings: '60 days',
    form: 'bottle',
    accent: '#166534',
    benefits: {
      mn: ['Стресс ба ядаргааг бууруулна', 'Тайван нойр ба анхаарал дэмжинэ', '100% ургамлын гаралтай'],
      en: ['Helps balance stress response', 'Supports calm focus & rest', '100% vegetarian herbal extract'],
    },
    inStock: true,
    rating: 4.9,
    reviews: 88,
  },
  {
    id: 'gnc-cranberry-dmannose',
    sku: 'GNC-CRN-100',
    category: 'herbal',
    name: 'Cranberry 400mg & D-Mannose 1000mg',
    nameMn: 'Цангис 400мг & D-Mannose 1000мг',
    subtitle: { mn: '100 уулт · Бөөр, шээсний замын хамгаалалт', en: '100 Servings · Urinary Tract Health' },
    description: {
      mn: 'Шээсний замын болон бөөрний эрүүл мэндийг байгалийн аргаар хамгаалах цангис жимс ба D-Маннозын хослол.',
      en: 'Targeted urinary tract support combining concentrated Cranberry extract with 1000mg D-Mannose.',
    },
    priceMnt: 105000,
    servings: '100 servings',
    form: 'bottle',
    accent: '#9F1239',
    benefits: {
      mn: ['Бөөр, давсагны эрүүл мэндийг дэмжинэ', 'Антиоксидант үйлчилгээтэй', '100 удаагийн хэрэглээ'],
      en: ['Supports urinary tract health', 'Natural antioxidant defense', '100 servings per bottle'],
    },
    inStock: true,
    rating: 4.8,
    reviews: 64,
  },

  // --- WEIGHT MANAGEMENT ---
  {
    id: 'gnc-lcarnitine-liquid',
    sku: 'GNC-LCR-3000',
    category: 'weight',
    name: 'L-Carnitine 3g Liquid',
    nameMn: 'Шингэн L-Carnitine 3000мг (Өөх шатаагч)',
    subtitle: { mn: '473мл · 3000мг · Өөх тосыг эрч хүч болгоно', en: '16 fl oz · 3000mg · Fat Metabolism' },
    description: {
      mn: 'Өөхний хүчлийг эсийн эрч хүч болгон хувиргаж, дасгал хөдөлгөөний үр дүнг нэмэгдүүлэх түргэн шингэдэг шингэн L-Карнитин.',
      en: 'Fast-absorbing 3000mg liquid L-Carnitine that helps convert stored fat into clean workout energy.',
    },
    priceMnt: 99000,
    compareAtMnt: 119000,
    servings: '31 servings',
    form: 'bottle',
    accent: '#EA580C',
    badge: { mn: 'Хямдрал', en: 'Sale' },
    benefits: {
      mn: ['Өөх шаталтыг байгалийн аргаар дэмжинэ', 'Кафейнгүй тул орой ч ууж болно', 'Түргэн шингэдэг шингэн хэлбэр'],
      en: ['Supports fat-to-energy metabolism', 'Stimulant-free formula', 'Rapid liquid absorption'],
    },
    inStock: true,
    rating: 4.8,
    reviews: 103,
  },
  {
    id: 'gnc-thermo-cla-90',
    sku: 'GNC-CLA-090',
    category: 'weight',
    name: 'GNC Total Lean® Thermo CLA',
    nameMn: 'Total Lean® Thermo CLA (90 капсул)',
    subtitle: { mn: '90 зөөлөн капсул · Галбиржуулах & Илчлэг', en: '90 Softgels · Body Composition' },
    description: {
      mn: 'Булчингийн массыг хадгалан өөхний хуримтлалыг бууруулах, биеийн галбирыг сайжруулах CLA болон термогеник найрлага.',
      en: 'Supports healthy body composition and calorie burning while preserving lean muscle tone.',
    },
    priceMnt: 124000,
    servings: '45 days',
    form: 'bottle',
    accent: '#DC2626',
    benefits: {
      mn: ['Биеийн галбир ба өөхний тэнцвэр', 'Бодисын солилцоог дэмжинэ', '45 хоногийн хэрэглээ'],
      en: ['Supports lean body tone', 'Boosts calorie metabolism', '45-day supply'],
    },
    inStock: true,
    rating: 4.7,
    reviews: 72,
  },

  // --- OMEGA, HEART & BRAIN ---
  {
    id: 'gnc-triple-strength-fish-oil',
    sku: 'GNC-TSFO-120',
    category: 'omega',
    name: 'Triple Strength Fish Oil 1000mg',
    nameMn: 'Гурвалсан хүчтэй Омега-3 Загасны тос',
    subtitle: { mn: '120 капсул · EPA 734мг + DHA 266мг', en: '120 Softgels · 1000mg EPA/DHA' },
    description: {
      mn: 'Зүрх судас, тархи, нүд болон үе мөчийг дэмжих өндөр тунтай, мөнгөн уснаас бүрэн цэвэршүүлсэн Омега-3.',
      en: 'Enteric-coated 1000mg EPA/DHA Omega-3 purified from mercury with zero fishy aftertaste.',
    },
    priceMnt: 149000,
    compareAtMnt: 175000,
    servings: '120 days',
    form: 'bottle',
    accent: '#0284C7',
    badge: { mn: 'Хямдрал', en: 'Sale' },
    benefits: {
      mn: ['Зүрх судас, тархи, үе мөчний тэжээл', 'Загасны үнэр гаргахгүй бүрхүүл', '5 шаттай цэвэршүүлсэн'],
      en: ['Heart, brain, eye & joint health', 'Enteric-coated, no fishy burps', 'Purified from heavy metals'],
    },
    inStock: true,
    rating: 4.9,
    reviews: 181,
  },
  {
    id: 'gnc-brain-health-60',
    sku: 'GNC-BRN-060',
    category: 'omega',
    name: 'GNC Brain Health Formula',
    nameMn: 'Тархины тэжээл & Ой тогтоолт (60ш)',
    subtitle: { mn: '60 шахмал · Ой санамж & Анхаарал', en: '60 Caplets · Memory & Focus' },
    description: {
      mn: 'Ой тогтоолт, оюуны ачаалал даах чадвар болон тархины цусан хангамжийг дэмжих Гинкго, Бакопа болон B аминдэмийн хослол.',
      en: 'Cognitive support blend featuring Ginkgo Biloba, Bacopa, and B-vitamins for sharp memory and focus.',
    },
    priceMnt: 118000,
    servings: '30 days',
    form: 'bottle',
    accent: '#4F46E5',
    benefits: {
      mn: ['Ой тогтоолт ба анхаарал сайжруулна', 'Оюуны ядаргаа бууруулна', 'Тархины цусан хангамж дэмжинэ'],
      en: ['Enhances memory & mental clarity', 'Supports cognitive stamina', 'With Ginkgo & Bacopa'],
    },
    inStock: true,
    rating: 4.8,
    reviews: 69,
  },

  // --- DIGESTION & SLEEP ---
  {
    id: 'gnc-probiotic-25b',
    sku: 'GNC-PRB-030',
    category: 'wellness',
    name: 'Probiotic Complex 25 Billion CFU',
    nameMn: 'Пробиотик Комплекс 25 Тэрбум CFU',
    subtitle: { mn: '30 капсул · Хоол боловсруулах & Дархлаа', en: '30 Capsules · Gut & Immune Health' },
    description: {
      mn: 'Гэдэсний ашигтай бичил биетийг тэнцвэржүүлж, хоол боловсруулалтыг сайжруулах 25 тэрбум амьд бактеритай пробиотик.',
      en: 'Multi-strain probiotic delivering 25 billion live cultures for digestive comfort and gut immunity.',
    },
    priceMnt: 115000,
    servings: '30 days',
    form: 'bottle',
    accent: '#15803D',
    benefits: {
      mn: ['25 тэрбум амьд бактери', 'Хоол боловсруулалтыг тэнцвэржүүлнэ', 'Хөргөгч шаардахгүй'],
      en: ['25 billion live cultures', 'Supports digestive comfort', 'Shelf-stable potency'],
    },
    inStock: true,
    rating: 4.8,
    reviews: 92,
  },
  {
    id: 'gnc-magnesium-250',
    sku: 'GNC-MAG-090',
    category: 'wellness',
    name: 'Magnesium 250mg + Calm Sleep',
    nameMn: 'Магни 250мг · Тайван нойр & Мэдрэл',
    subtitle: { mn: '90 шахмал · Булчин ба нойрны чанар', en: '90 Caplets · Sleep & Nerve Support' },
    description: {
      mn: 'Мэдрэлийн ядаргаа тайлж, гүн нойрсолт болон булчингийн агшилтыг суллахад туслах өдөр тутмын магни.',
      en: 'Essential magnesium supporting restful sleep, muscle relaxation, and nervous system balance.',
    },
    priceMnt: 72000,
    servings: '90 days',
    form: 'bottle',
    accent: '#4338CA',
    benefits: {
      mn: ['Гүн, тайван нойрыг дэмжинэ', 'Булчин татах, ядрахаас сэргийлнэ', '90 хоногийн хэрэглээ'],
      en: ['Promotes restful sleep', 'Relieves muscle tension', '90-day supply'],
    },
    inStock: true,
    rating: 4.9,
    reviews: 114,
  },
];

export function getDiscountPercent(product: Product): number | null {
  if (!product.compareAtMnt || product.compareAtMnt <= product.priceMnt) {
    return null;
  }
  return Math.round(((product.compareAtMnt - product.priceMnt) / product.compareAtMnt) * 100);
}
