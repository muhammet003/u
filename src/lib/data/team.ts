import type { TeamMember, Testimonial } from "@/types";

export const teamMembers: TeamMember[] = [
  {
    id: "t1",
    name: "Mehmet Yılmaz",
    role: { tr: "Kurucu Ortak & Genel Müdür", ar: "شريك مؤسس ومدير عام" },
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "t2",
    name: "Elif Kaya",
    role: { tr: "Satış Direktörü", ar: "مديرة المبيعات" },
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "t3",
    name: "Ahmed Al-Sayed",
    role: { tr: "Uluslararası Müşteri İlişkileri Yöneticisi", ar: "مدير علاقات العملاء الدوليين" },
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "t4",
    name: "Zeynep Demir",
    role: { tr: "Yatırım Danışmanı", ar: "مستشارة استثمار" },
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "t5",
    name: "Burak Şahin",
    role: { tr: "Hukuk Müşaviri", ar: "مستشار قانوني" },
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "t6",
    name: "Lina Haddad",
    role: { tr: "Pazarlama ve İletişim Müdürü", ar: "مديرة التسويق والاتصالات" },
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "ts1",
    name: "Omar Al-Faisal",
    location: { tr: "Riyad, Suudi Arabistan", ar: "الرياض، السعودية" },
    quote: {
      tr: "İstanbul'da yatırım amaçlı bir daire satın alırken ekip bana her aşamada destek oldu. Süreç son derece şeffaf ve profesyoneldi.",
      ar: "ساعدني الفريق في كل مرحلة من مراحل شراء شقة استثمارية في إسطنبول. كانت العملية شفافة واحترافية للغاية.",
    },
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "ts2",
    name: "Fatima Al-Zahrani",
    location: { tr: "Dubai, BAE", ar: "دبي، الإمارات" },
    quote: {
      tr: "Antalya'da hayalimizdeki villayı bulmamızda büyük rol oynadılar. Arapça iletişim kurabilmek süreci çok kolaylaştırdı.",
      ar: "كان لهم دور كبير في إيجاد فيلا أحلامنا في أنطاليا. لقد سهّل التواصل باللغة العربية العملية بشكل كبير.",
    },
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "ts3",
    name: "Yusuf Kara",
    location: { tr: "Berlin, Almanya", ar: "برلين، ألمانيا" },
    quote: {
      tr: "Yurt dışından satın alma işlemini vekâlet yoluyla sorunsuz şekilde tamamladık. Hukuki danışmanlık hizmetleri gerçekten güven verici.",
      ar: "أتممنا عملية الشراء من الخارج عبر التوكيل دون أي مشاكل. خدمات الاستشارة القانونية كانت موثوقة فعلاً.",
    },
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "ts4",
    name: "Layla Mansour",
    location: { tr: "Amman, Ürdün", ar: "عمّان، الأردن" },
    quote: {
      tr: "Bodrum'da satın aldığımız villa, beklentilerimizin çok üzerinde çıktı. Danışmanlarımızın titiz yaklaşımı için çok teşekkür ederiz.",
      ar: "تجاوزت الفيلا التي اشتريناها في بودروم كل توقعاتنا. شكراً جزيلاً لمستشارينا على دقتهم واهتمامهم.",
    },
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop",
  },
];
