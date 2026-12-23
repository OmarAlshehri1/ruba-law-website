import type { Locale } from "@/lib/routes";

// Public service scopes: docs/01-existing-website-audit.md. Editorial wording and
// English translations are provisional, not approved legal/marketing copy.
export const serviceIds = [
  "corporate",
  "advice",
  "contracts",
  "litigation",
  "documentation",
  "enforcement",
  "committees",
] as const;
export type ServiceId = (typeof serviceIds)[number];
type ServiceCopy = { title: string; summary: string };
type Copy = {
  brand: string;
  brandDescription: string;
  nav: { about: string; services: string; contact: string };
  menu: string;
  close: string;
  menuLabel: string;
  switchLanguage: string;
  skip: string;
  consultation: string;
  location: string;
  eyebrow: string;
  heroLine1: string;
  heroLine2: string;
  heroIntro: string;
  discover: string;
  scroll: string;
  introTitle: string;
  introText: string;
  servicesLabel: string;
  servicesTitle: string;
  servicesIntro: string;
  panelLabel: string;
  discuss: string;
  serviceCopy: Record<ServiceId, ServiceCopy>;
  contactLabel: string;
  contactTitle: string;
  call: string;
  whatsapp: string;
  hoursLabel: string;
  hours: string[];
  addressLabel: string;
  address: string;
  backTop: string;
};
export const copy: Record<Locale, Copy> = {
  ar: {
    brand: "ربى",
    brandDescription: "للمحاماة والاستشارات القانونية",
    nav: {
      about: "عن الشركة",
      services: "مجالات الممارسة",
      contact: "تواصل معنا",
    },
    menu: "القائمة",
    close: "إغلاق",
    menuLabel: "التنقل الرئيسي",
    switchLanguage: "View this page in English",
    skip: "انتقل إلى المحتوى",
    consultation: "طلب استشارة",
    location: "الطائف، المملكة العربية السعودية",
    eyebrow: "شركة ربى الأزوري للمحاماة",
    heroLine1: "وضوح في الرؤية،",
    heroLine2: "ثبات في الموقف.",
    heroIntro:
      "استشارات وتمثيل قانوني للشركات والأفراد. نقرأ التفاصيل، ونضع مصلحتك في صميم كل خطوة.",
    discover: "اكتشف مجالاتنا",
    scroll: "عن الشركة",
    introTitle: "عن الشركة",
    introText:
      "تقدم شركة ربى الأزوري للمحاماة خدمات قانونية للشركات والأفراد، تشمل الاستشارات والعقود والتوثيق والتمثيل القضائي. من الطائف، نعمل على فهم احتياجك وتحديد الخطوة القانونية المناسبة.",
    servicesLabel: "مجالات الممارسة",
    servicesTitle: "مجالات الممارسة",
    servicesIntro:
      "من تأسيس الأعمال إلى تسوية النزاعات، تعرف على المجالات التي يمكننا مساعدتك فيها.",
    panelLabel: "تحريك التكوين الهندسي: ",
    discuss: "تحدث معنا عن هذا المجال",
    serviceCopy: {
      corporate: {
        title: "الشركات والأعمال",
        summary:
          "خدمات قانونية في تأسيس الشركات وتعديل عقودها، ومسائل الإفلاس وحماية الملكية الفكرية.",
      },
      advice: {
        title: "الاستشارات القانونية",
        summary:
          "استشارات للشركات والأفراد في المسائل التجارية والعمالية والشخصية، لفهم الخيارات وتحديد الخطوة التالية.",
      },
      contracts: {
        title: "العقود والاتفاقيات",
        summary:
          "صياغة ومراجعة العقود والاتفاقيات، مع العناية بالتزامات الأطراف وحماية مصالحهم.",
      },
      litigation: {
        title: "الترافع والتمثيل القضائي",
        summary:
          "تمثيل العملاء أمام المحاكم بمختلف درجاتها، وإعداد المذكرات واللوائح ومتابعة الإجراءات القضائية.",
      },
      documentation: {
        title: "التوثيق والتسجيل العيني",
        summary:
          "خدمات توثيق العقود والوكالات والإقرارات، وتسجيل الحقوق العينية وفق الأنظمة ذات الصلة.",
      },
      enforcement: {
        title: "التنفيذ والتحصيل",
        summary:
          "متابعة تنفيذ الأحكام القضائية والتحصيل القانوني للمستحقات المالية والحقوق.",
      },
      committees: {
        title: "التمثيل أمام اللجان والهيئات",
        summary:
          "تمثيل العملاء أمام اللجان والهيئات القضائية وشبه القضائية، ومتابعة النزاعات أمام الجهات المختصة.",
      },
    },
    contactLabel: "تواصل معنا",
    contactTitle: "تواصل معنا",
    call: "اتصل بنا",
    whatsapp: "راسلنا عبر واتساب",
    hoursLabel: "أوقات العمل",
    hours: [
      "الأحد – الخميس: ٩ ص – ١٢ ظ / ٥ م – ٩ م",
      "السبت: ٥ م – ٩ م",
      "الجمعة: مغلق",
    ],
    addressLabel: "موقع الشركة",
    address: "الطائف، شهار، شارع الستين",
    backTop: "العودة إلى الأعلى",
  },
  en: {
    brand: "Ruba",
    brandDescription: "Law & Legal Consultancy",
    nav: {
      about: "The firm",
      services: "Our practice",
      contact: "Get in touch",
    },
    menu: "Menu",
    close: "Close",
    menuLabel: "Main navigation",
    switchLanguage: "عرض الصفحة باللغة العربية",
    skip: "Skip to content",
    consultation: "Request a consultation",
    location: "Taif, Saudi Arabia",
    eyebrow: "Ruba Al-Azouri Law Firm",
    heroLine1: "Clarity of vision.",
    heroLine2: "Strength of purpose.",
    heroIntro:
      "Legal counsel and representation for businesses and individuals. A considered perspective, with your interests at its heart.",
    discover: "Explore our practice",
    scroll: "About the firm",
    introTitle: "The firm",
    introText:
      "Ruba Al-Azouri provides legal services for businesses and individuals, including advice, contracts, documentation and court representation. Based in Taif, the firm works to understand your needs and identify the appropriate legal next step.",
    servicesLabel: "Our practice",
    servicesTitle: "Our practice",
    servicesIntro:
      "From establishing a business to resolving a dispute, explore the areas in which we can assist.",
    panelLabel: "Animate architectural composition: ",
    discuss: "Discuss this area with us",
    serviceCopy: {
      corporate: {
        title: "Corporate & business",
        summary:
          "Legal services for company formation and amendments, insolvency matters and the protection of intellectual property.",
      },
      advice: {
        title: "Legal advisory",
        summary:
          "Advice for businesses and individuals on commercial, employment and personal matters, helping clarify the next step.",
      },
      contracts: {
        title: "Contracts & agreements",
        summary:
          "Drafting and reviewing contracts and agreements, with care for each party’s obligations and interests.",
      },
      litigation: {
        title: "Litigation & representation",
        summary:
          "Representation before courts at different levels, preparation of legal submissions and follow-up of proceedings.",
      },
      documentation: {
        title: "Documentation & registration",
        summary:
          "Documentation of contracts, powers of attorney and declarations, and registration of property rights under the relevant rules.",
      },
      enforcement: {
        title: "Enforcement & recovery",
        summary:
          "Following the enforcement of court judgments and the legal recovery of financial entitlements and rights.",
      },
      committees: {
        title: "Committees & tribunals",
        summary:
          "Representation before judicial and quasi-judicial committees and bodies, following disputes before the appropriate authority.",
      },
    },
    contactLabel: "Get in touch",
    contactTitle: "Get in touch",
    call: "Call the firm",
    whatsapp: "Message on WhatsApp",
    hoursLabel: "Office hours",
    hours: [
      "Sun – Thu: 9am – noon / 5pm – 9pm",
      "Saturday: 5pm – 9pm",
      "Friday: closed",
    ],
    addressLabel: "Find us",
    address: "Al-Sitteen Street, Shahar, Taif",
    backTop: "Back to top",
  },
};
export function getCopy(locale: Locale) {
  return copy[locale];
}
