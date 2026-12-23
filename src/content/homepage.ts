import type { Locale } from "@/lib/routes";
// Source: published /about/ inventory, docs/01. Names are published claims;
// current roster, credentials and English transliterations need client approval.
export const homepage = {
  ar: {
    aboutLink: "تعرّف على الشركة", whyTitle: "قيم الشركة",
    whyIntro: "حماية مصالح العملاء وتحقيق العدالة من أهداف الشركة.",
    principles: [
      ["العدالة", "نجعل العدالة أساس العمل القانوني الذي نقدمه."],
      ["الاحترافية", "نلتزم بالمعايير المهنية في التعامل مع القضايا والاستشارات."],
      ["الالتزام", "نعمل على صون حقوق العملاء وتقديم الحلول القانونية المناسبة لهم."],
    ],
    peopleLabel: "فريق العمل", peopleTitle: "فريق العمل", peopleIntro: "يعمل فريق الشركة في القضايا الجنائية والتجارية والعمالية والعامة.",
    people: [
      ["اسماء عبدالرحمن الطلحي", "محامية", "القضايا الجنائية · المرافعات والمذكرات"],
      ["امل منصور العتيبي", "محامية", "القانون التجاري · الشركات والعقود والمنازعات"],
      ["بدور رداد الربيعي", "محامية", "القضايا العمالية والعامة · المرافعات والمذكرات"],
    ],
    peopleContact: "للتواصل مع الفريق", footerIdentity: "شركة ربى الأزوري للمحاماة", legal: "معلومات الموقع", privacy: "الخصوصية", terms: "استخدام الموقع",
    copyright: "© 2026 شركة ربى الأزوري للمحاماة. جميع الحقوق محفوظة.",
  },
  en: {
    aboutLink: "Learn about the firm", whyTitle: "Our values",
    whyIntro: "Protecting clients’ interests and pursuing justice are central to the firm’s purpose.",
    principles: [
      ["Justice", "Justice guides the legal work we undertake."],
      ["Professionalism", "We uphold professional standards in legal matters and consultations."],
      ["Commitment", "We work to protect clients’ rights and provide appropriate legal solutions."],
    ],
    peopleLabel: "Our people", peopleTitle: "Our team", peopleIntro: "The firm’s team works across criminal, commercial, labour and general legal matters.",
    people: [
      ["Asmaa Abdulrahman Al-Talhi", "Lawyer", "Criminal matters · Advocacy and legal memoranda"],
      ["Amal Mansour Al-Otaibi", "Lawyer", "Commercial law · Companies, contracts and disputes"],
      ["Budoor Raddad Al-Rubaie", "Lawyer", "Labour and general matters · Advocacy and legal memoranda"],
    ],
    peopleContact: "Speak with the team", footerIdentity: "Ruba Al-Azouri Law Firm", legal: "Website information", privacy: "Privacy", terms: "Website use",
    copyright: "© 2026 Ruba Law. All rights reserved.",
  },
} satisfies Record<Locale, object>;
