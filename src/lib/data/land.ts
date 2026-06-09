import type { LandListing } from "@/types";

export const landListings: LandListing[] = [
  {
    id: "l1",
    slug: "arnavutkoy-residential-land",
    title: {
      tr: "Arnavutköy'de Konut İmarlı Yatırımlık Arsa",
      ar: "أرض استثمارية بتصنيف سكني في أرناوود كوي",
    },
    description: {
      tr: "İstanbul'un hızla gelişen bölgelerinden Arnavutköy'de, yeni ulaşım projelerine yakın konumda konut imarlı arsa. Bölgedeki altyapı yatırımları ile değer artışı bekleniyor.",
      ar: "أرض بتصنيف سكني في أرناوود كوي، إحدى المناطق سريعة التطور في إسطنبول، وتقع بالقرب من مشاريع النقل الجديدة. يُتوقع ارتفاع قيمتها مع استثمارات البنية التحتية في المنطقة.",
    },
    zoning: "residential",
    price: 18750000,
    pricePerM2: 18750,
    city: { tr: "İstanbul", ar: "إسطنبول" },
    district: { tr: "Arnavutköy", ar: "أرناوود كوي" },
    area: 1000,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop&sat=-50",
      "https://images.unsplash.com/photo-1464082354059-27db6ce50048?q=80&w=1600&auto=format&fit=crop",
    ],
    lat: 41.1925,
    lng: 28.7406,
    createdAt: "2026-05-18",
  },
  {
    id: "l2",
    slug: "antalya-tourism-land",
    title: {
      tr: "Antalya Kaş'ta Turizm İmarlı Sahil Arsası",
      ar: "أرض ساحلية بتصنيف سياحي في كاش - أنطاليا",
    },
    description: {
      tr: "Akdeniz'in eşsiz koylarına sahip Kaş bölgesinde, turizm imarlı ve deniz manzaralı bu arsa, butik otel veya tatil köyü projeleri için yüksek potansiyel taşıyor.",
      ar: "تقع هذه الأرض في منطقة كاش ذات الخلجان الفريدة على البحر الأبيض المتوسط، وتحمل تصنيفاً سياحياً وإطلالة بحرية، وتمتلك إمكانات عالية لمشاريع الفنادق البوتيكية أو القرى السياحية.",
    },
    zoning: "tourism",
    price: 42000000,
    pricePerM2: 28000,
    city: { tr: "Antalya", ar: "أنطاليا" },
    district: { tr: "Kaş", ar: "كاش" },
    area: 1500,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop&sat=20",
      "https://images.unsplash.com/photo-1473773508845-188df298d2d1?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505765050516-f72dcac9c60e?q=80&w=1600&auto=format&fit=crop",
    ],
    lat: 36.2021,
    lng: 29.6414,
    createdAt: "2026-05-09",
  },
  {
    id: "l3",
    slug: "izmir-commercial-land",
    title: {
      tr: "İzmir Bayraklı'da Ticari İmarlı Köşe Arsa",
      ar: "أرض زاوية بتصنيف تجاري في بايراكلي - إزمير",
    },
    description: {
      tr: "İzmir'in yeni iş merkezi Bayraklı'da, ana caddeye cepheli ticari imarlı köşe arsa. Plaza, AVM veya karma kullanım projeleri için elverişli.",
      ar: "أرض زاوية بتصنيف تجاري تطل على الشارع الرئيسي في بايراكلي، مركز الأعمال الجديد في إزمير. مناسبة لمشاريع الأبراج التجارية أو المراكز التجارية أو المشاريع متعددة الاستخدامات.",
    },
    zoning: "commercial",
    price: 31500000,
    pricePerM2: 35000,
    city: { tr: "İzmir", ar: "إزمير" },
    district: { tr: "Bayraklı", ar: "بايراكلي" },
    area: 900,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1444723121867-7a241cacace9?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop",
    ],
    lat: 38.4633,
    lng: 27.1735,
    createdAt: "2026-04-22",
  },
  {
    id: "l4",
    slug: "bursa-mixed-use-land",
    title: {
      tr: "Bursa Nilüfer'de Karma Kullanım Arsası",
      ar: "أرض متعددة الاستخدامات في نيلوفر - بورصا",
    },
    description: {
      tr: "Bursa'nın gözde bölgesi Nilüfer'de, hem konut hem ticari kullanıma uygun karma imarlı arsa. Üniversite ve sanayi bölgelerine yakın konumu ile dikkat çekiyor.",
      ar: "أرض بتصنيف متعدد الاستخدامات تصلح للسكن والتجارة في نيلوفر، إحدى أبرز مناطق بورصا. تتميز بقربها من الجامعات والمناطق الصناعية.",
    },
    zoning: "mixed",
    price: 12600000,
    pricePerM2: 12000,
    city: { tr: "Bursa", ar: "بورصا" },
    district: { tr: "Nilüfer", ar: "نيلوفر" },
    area: 1050,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop&sat=-30",
      "https://images.unsplash.com/photo-1464082354059-27db6ce50048?q=80&w=1600&auto=format&fit=crop&sat=-20",
      "https://images.unsplash.com/photo-1444664597500-035e29ff0ec0?q=80&w=1600&auto=format&fit=crop",
    ],
    lat: 40.2204,
    lng: 28.9636,
    createdAt: "2026-03-14",
  },
  {
    id: "l5",
    slug: "sakarya-agricultural-land",
    title: {
      tr: "Sakarya'da Verimli Tarım Arazisi",
      ar: "أرض زراعية خصبة في سكاريا",
    },
    description: {
      tr: "Sakarya Ovası'nda, sulama imkanına sahip verimli tarım arazisi. Hem tarımsal üretim hem de uzun vadeli arazi yatırımı için uygun bir fırsat sunuyor.",
      ar: "أرض زراعية خصبة في سهل سكاريا تتمتع بإمكانية الري. تمثل فرصة مناسبة سواء للإنتاج الزراعي أو للاستثمار العقاري طويل الأمد.",
    },
    zoning: "agricultural",
    price: 4200000,
    pricePerM2: 2100,
    city: { tr: "Sakarya", ar: "سكاريا" },
    district: { tr: "Akyazı", ar: "أكيازي" },
    area: 2000,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop&sat=40",
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=1600&auto=format&fit=crop",
    ],
    lat: 40.6814,
    lng: 30.3781,
    createdAt: "2026-02-27",
  },
  {
    id: "l6",
    slug: "yalova-residential-plot",
    title: {
      tr: "Yalova'da Termal Bölgeye Yakın Konut Arsası",
      ar: "أرض سكنية قريبة من المنطقة الحرارية في يالوفا",
    },
    description: {
      tr: "Yalova'nın termal turizm bölgesine yakın, sakin ve doğayla iç içe bir konumda yer alan konut imarlı arsa. Müstakil ev veya butik proje için uygundur.",
      ar: "أرض بتصنيف سكني تقع في موقع هادئ قريب من الطبيعة بالقرب من منطقة السياحة الحرارية في يالوفا. مناسبة لبناء منزل مستقل أو مشروع بوتيكي.",
    },
    zoning: "residential",
    price: 3850000,
    pricePerM2: 7000,
    city: { tr: "Yalova", ar: "يالوفا" },
    district: { tr: "Termal", ar: "ترمال" },
    area: 550,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1444664597500-035e29ff0ec0?q=80&w=1600&auto=format&fit=crop&sat=-10",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop&sat=10",
      "https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?q=80&w=1600&auto=format&fit=crop",
    ],
    lat: 40.6226,
    lng: 29.2547,
    createdAt: "2026-01-30",
  },
];

export function getFeaturedLand() {
  return landListings.filter((l) => l.featured);
}

export function getLandBySlug(slug: string) {
  return landListings.find((l) => l.slug === slug);
}
