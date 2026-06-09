import type { Property } from "@/types";

export const properties: Property[] = [
  {
    id: "p1",
    slug: "besiktas-bosphorus-residence",
    title: {
      tr: "Beşiktaş Boğaz Manzaralı Lüks Rezidans",
      ar: "شقة فاخرة في رزيدانس بإطلالة على البوسفور - بشكتاش",
    },
    description: {
      tr: "Beşiktaş'ın merkezinde, Boğaz manzaralı bu lüks rezidans dairesi geniş yaşam alanları, akıllı ev sistemi ve özel otopark ile konforlu bir yaşam sunuyor. Bina içerisinde spa, kapalı yüzme havuzu ve fitness merkezi bulunmaktadır.",
      ar: "تقع هذه الشقة الفاخرة في قلب بشكتاش وتتميز بإطلالة رائعة على مضيق البوسفور، وتوفر مساحات معيشة واسعة ونظام منزل ذكي وموقف سيارات خاص. يضم المبنى سبا وحمام سباحة داخلي ومركز لياقة بدنية.",
    },
    type: "residence",
    status: "new",
    price: 18500000,
    city: { tr: "İstanbul", ar: "إسطنبول" },
    district: { tr: "Beşiktaş", ar: "بشكتاش" },
    rooms: 3,
    bathrooms: 2,
    area: 165,
    floor: 8,
    yearBuilt: 2025,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
    ],
    amenities: [
      { tr: "Kapalı Yüzme Havuzu", ar: "حمام سباحة داخلي" },
      { tr: "Akıllı Ev Sistemi", ar: "نظام منزل ذكي" },
      { tr: "Özel Otopark", ar: "موقف سيارات خاص" },
      { tr: "7/24 Güvenlik", ar: "أمن على مدار الساعة" },
      { tr: "Spa ve Fitness", ar: "سبا ومركز لياقة" },
      { tr: "Boğaz Manzarası", ar: "إطلالة على البوسفور" },
    ],
    lat: 41.0429,
    lng: 29.0093,
    createdAt: "2026-05-20",
  },
  {
    id: "p2",
    slug: "antalya-konyaalti-villa",
    title: {
      tr: "Konyaaltı'nda Deniz Manzaralı Müstakil Villa",
      ar: "فيلا مستقلة بإطلالة بحرية في كونيالطي - أنطاليا",
    },
    description: {
      tr: "Konyaaltı sahiline yakın, özel havuzlu ve geniş bahçeli bu müstakil villa, ailenizle huzurlu bir yaşam için idealdir. Ferah salonu ve panoramik deniz manzaralı terası ile öne çıkıyor.",
      ar: "تقع هذه الفيلا المستقلة بالقرب من شاطئ كونيالطي وتضم مسبحاً خاصاً وحديقة واسعة، وهي مثالية لحياة هادئة مع العائلة. تتميز بصالة واسعة وتراس بإطلالة بانورامية على البحر.",
    },
    type: "villa",
    status: "resale",
    price: 24750000,
    city: { tr: "Antalya", ar: "أنطاليا" },
    district: { tr: "Konyaaltı", ar: "كونيالطي" },
    rooms: 5,
    bathrooms: 4,
    area: 320,
    floor: 2,
    yearBuilt: 2018,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1600&auto=format&fit=crop",
    ],
    amenities: [
      { tr: "Özel Yüzme Havuzu", ar: "مسبح خاص" },
      { tr: "Geniş Bahçe", ar: "حديقة واسعة" },
      { tr: "Deniz Manzarası", ar: "إطلالة بحرية" },
      { tr: "Kapalı Garaj", ar: "كراج مغلق" },
      { tr: "Barbekü Alanı", ar: "منطقة شواء" },
    ],
    lat: 36.8531,
    lng: 30.6231,
    createdAt: "2026-05-12",
  },
  {
    id: "p3",
    slug: "atasehir-modern-apartment",
    title: {
      tr: "Ataşehir'de Modern 2+1 Daire",
      ar: "شقة عصرية غرفتين وصالة في أتاشهير",
    },
    description: {
      tr: "Ataşehir'in merkezi konumunda, toplu taşımaya yürüme mesafesinde modern bir site içerisinde yer alan bu daire, ilk ev sahipleri ve yatırımcılar için mükemmel bir seçenektir.",
      ar: "تقع هذه الشقة في موقع مركزي في أتاشهير ضمن مجمع سكني عصري على مقربة من وسائل النقل العام، وهي خيار ممتاز لأول مالكي المنازل والمستثمرين على حد سواء.",
    },
    type: "apartment",
    status: "resale",
    price: 6200000,
    city: { tr: "İstanbul", ar: "إسطنبول" },
    district: { tr: "Ataşehir", ar: "أتاشهير" },
    rooms: 2,
    bathrooms: 1,
    area: 95,
    floor: 4,
    yearBuilt: 2016,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1600&auto=format&fit=crop",
    ],
    amenities: [
      { tr: "Site İçi Otopark", ar: "موقف سيارات داخل المجمع" },
      { tr: "Çocuk Oyun Alanı", ar: "منطقة ألعاب أطفال" },
      { tr: "Yeşil Alan", ar: "مساحة خضراء" },
      { tr: "Asansör", ar: "مصعد" },
    ],
    lat: 40.9923,
    lng: 29.1244,
    createdAt: "2026-04-29",
  },
  {
    id: "p4",
    slug: "levent-business-office",
    title: {
      tr: "Levent'te Prestijli Plaza Ofisi",
      ar: "مكتب فاخر في برج أعمال - ليفنت",
    },
    description: {
      tr: "İstanbul'un finans merkezi Levent'te, A sınıfı bir plazada yer alan bu ofis, kurumsal şirketler için prestijli bir adres sunuyor. Geniş toplantı salonları ve modern altyapısıyla dikkat çekiyor.",
      ar: "يقع هذا المكتب في برج أعمال من الفئة الأولى في ليفنت، المركز المالي لإسطنبول، ويوفر عنواناً مرموقاً للشركات. يتميز بقاعات اجتماعات واسعة وبنية تحتية عصرية.",
    },
    type: "office",
    status: "new",
    price: 14300000,
    city: { tr: "İstanbul", ar: "إسطنبول" },
    district: { tr: "Levent", ar: "ليفنت" },
    rooms: 6,
    bathrooms: 2,
    area: 240,
    floor: 12,
    yearBuilt: 2024,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1600&auto=format&fit=crop",
    ],
    amenities: [
      { tr: "Toplantı Salonları", ar: "قاعات اجتماعات" },
      { tr: "Kapalı Otopark", ar: "موقف سيارات مغلق" },
      { tr: "7/24 Güvenlik", ar: "أمن على مدار الساعة" },
      { tr: "Yüksek Hızlı İnternet Altyapısı", ar: "بنية تحتية إنترنت عالية السرعة" },
    ],
    lat: 41.0822,
    lng: 29.0103,
    createdAt: "2026-05-02",
  },
  {
    id: "p5",
    slug: "bodrum-yalikavak-villa",
    title: {
      tr: "Yalıkavak'ta Marina Manzaralı Villa",
      ar: "فيلا بإطلالة على المارينا في يالikavak - بودروم",
    },
    description: {
      tr: "Bodrum Yalıkavak Marina'ya yakın, modern mimarisi ve infinity havuzu ile dikkat çeken bu villa, hem tatil hem yatırım amaçlı kullanım için idealdir.",
      ar: "تقع هذه الفيلا بالقرب من مارينا يالikavak في بودروم، وتتميز بتصميمها المعماري العصري ومسبح إنفينيتي، وهي مثالية للاستخدام كمصيف أو كاستثمار.",
    },
    type: "villa",
    status: "new",
    price: 32900000,
    city: { tr: "Muğla", ar: "موغلا" },
    district: { tr: "Yalıkavak / Bodrum", ar: "يالikavak / بودروم" },
    rooms: 4,
    bathrooms: 3,
    area: 280,
    floor: 2,
    yearBuilt: 2025,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?q=80&w=1600&auto=format&fit=crop",
    ],
    amenities: [
      { tr: "Infinity Havuz", ar: "مسبح إنفينيتي" },
      { tr: "Marina Manzarası", ar: "إطلالة على المارينا" },
      { tr: "Akıllı Ev Sistemi", ar: "نظام منزل ذكي" },
      { tr: "Özel Bahçe", ar: "حديقة خاصة" },
    ],
    lat: 37.1052,
    lng: 27.2783,
    createdAt: "2026-05-28",
  },
  {
    id: "p6",
    slug: "kadikoy-retail-shop",
    title: {
      tr: "Kadıköy'de Cadde Üzeri Dükkan",
      ar: "محل تجاري على شارع رئيسي في كاديكوي",
    },
    description: {
      tr: "Kadıköy'ün en hareketli caddelerinden birinde, yüksek yaya trafiğine sahip bu dükkan, perakende veya kafe işletmeciliği için yüksek potansiyel sunuyor.",
      ar: "يقع هذا المحل في أحد أكثر شوارع كاديكوي ازدحاماً، ويتميز بحركة مشاة عالية، مما يمنحه إمكانات كبيرة لتجارة التجزئة أو افتتاح مقهى.",
    },
    type: "shop",
    status: "resale",
    price: 9800000,
    city: { tr: "İstanbul", ar: "إسطنبول" },
    district: { tr: "Kadıköy", ar: "كاديكوي" },
    rooms: 1,
    bathrooms: 1,
    area: 110,
    floor: 0,
    yearBuilt: 2010,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1604014238170-4def1e4e6fcf?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1604014237800-1c9102c219da?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582037928769-181cf6ee3e3c?q=80&w=1600&auto=format&fit=crop",
    ],
    amenities: [
      { tr: "Yüksek Yaya Trafiği", ar: "حركة مشاة عالية" },
      { tr: "Vitrin Cephesi", ar: "واجهة عرض" },
      { tr: "Depo Alanı", ar: "مساحة تخزين" },
    ],
    lat: 40.9908,
    lng: 29.0274,
    createdAt: "2026-04-15",
  },
  {
    id: "p7",
    slug: "uskudar-camlica-residence",
    title: {
      tr: "Üsküdar Çamlıca'da Şehir Manzaralı Daire",
      ar: "شقة بإطلالة على المدينة في تشاملجا - أوسكودار",
    },
    description: {
      tr: "Çamlıca Tepesi'ne yakın, şehrin panoramik manzarasına sahip bu daire, sakin bir yaşam ile şehir merkezine kolay ulaşımı bir arada sunuyor.",
      ar: "تقع هذه الشقة بالقرب من تلة تشاملجا وتتمتع بإطلالة بانورامية على المدينة، وتجمع بين الحياة الهادئة وسهولة الوصول إلى وسط المدينة.",
    },
    type: "apartment",
    status: "new",
    price: 7450000,
    city: { tr: "İstanbul", ar: "إسطنبول" },
    district: { tr: "Üsküdar", ar: "أوسكودار" },
    rooms: 3,
    bathrooms: 2,
    area: 140,
    floor: 6,
    yearBuilt: 2025,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560184897-ae75f418493e?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1600&auto=format&fit=crop",
    ],
    amenities: [
      { tr: "Şehir Manzarası", ar: "إطلالة على المدينة" },
      { tr: "Kapalı Otopark", ar: "موقف سيارات مغلق" },
      { tr: "Yeşil Alan", ar: "مساحة خضراء" },
      { tr: "Spor Salonu", ar: "صالة رياضية" },
    ],
    lat: 41.0214,
    lng: 29.0731,
    createdAt: "2026-06-01",
  },
  {
    id: "p8",
    slug: "izmir-karsiyaka-apartment",
    title: {
      tr: "Karşıyaka'da Sahile Yakın Aile Dairesi",
      ar: "شقة عائلية قريبة من الشاطئ في كارشِياكا - إزمير",
    },
    description: {
      tr: "İzmir Karşıyaka sahiline yürüme mesafesinde, ferah balkonu ve aile dostu site içerisinde yer alan bu daire, deniz havası içinde rahat bir yaşam sunuyor.",
      ar: "تقع هذه الشقة على مسافة قريبة سيراً من شاطئ كارشِياكا في إزمير، وتتميز بشرفة واسعة ومجمع سكني مناسب للعائلات، وتوفر حياة مريحة في أجواء بحرية.",
    },
    type: "apartment",
    status: "resale",
    price: 5350000,
    city: { tr: "İzmir", ar: "إزمير" },
    district: { tr: "Karşıyaka", ar: "كارشِياكا" },
    rooms: 3,
    bathrooms: 1,
    area: 120,
    floor: 3,
    yearBuilt: 2014,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1600&auto=format&fit=crop",
    ],
    amenities: [
      { tr: "Denize Yakın", ar: "قريبة من البحر" },
      { tr: "Ferah Balkon", ar: "شرفة واسعة" },
      { tr: "Otopark", ar: "موقف سيارات" },
      { tr: "Güvenlik", ar: "أمن" },
    ],
    lat: 38.4615,
    lng: 27.1116,
    createdAt: "2026-03-30",
  },
];

export function getFeaturedProperties() {
  return properties.filter((p) => p.featured);
}

export function getLatestProperties(count = 6) {
  return [...properties]
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .slice(0, count);
}

export function getPropertyBySlug(slug: string) {
  return properties.find((p) => p.slug === slug);
}

export function getSimilarProperties(property: Property, count = 3) {
  return properties
    .filter((p) => p.id !== property.id && p.type === property.type)
    .slice(0, count);
}
