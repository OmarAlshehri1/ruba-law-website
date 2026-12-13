import type { Locale } from "@/lib/routes";
// Source: published /about/ inventory, docs/01. Names are published claims;
// current roster, credentials and English transliterations need client approval.
export const homepage = {
  ar: {
    aboutLink: "تعرّف على نهجنا", whyLabel: "لماذا رُبى", whyTitle: "قبل الخطوة،\nنفهم المسألة.",
    whyIntro: "العناية القانونية تبدأ بالاستماع. من قراءة الوقائع إلى مناقشة الخيارات، نمنح كل مسألة سياقها.",
    principles: [
      ["فهمٌ للسياق", "نستمع إلى احتياجك ونراجع التفاصيل والمستندات لتكوين صورة واضحة عن المسألة."],
      ["وضوحٌ في الخيارات", "نناقش المسارات القانونية المتاحة وما يتطلبه كل مسار، لتكون الخطوة التالية مفهومة."],
      ["عنايةٌ في المتابعة", "نرتّب العمل حول متطلبات المسألة، مع الاهتمام بصياغة المستندات ومتابعة الإجراءات."],
    ],
    peopleLabel: "فريق العمل", peopleTitle: "أسماءٌ تعرف\nقيمة التفاصيل.", peopleIntro: "مجالات عمل متكاملة، يجمعها الاهتمام بالمسألة القانونية وما وراءها من تفاصيل.",
    people: [
      ["اسماء عبدالرحمن الطلحي", "محامية", "القضايا الجنائية · المرافعات والمذكرات"],
      ["امل منصور العتيبي", "محامية", "القانون التجاري · الشركات والعقود والمنازعات"],
      ["بدور رداد الربيعي", "محامية", "القضايا العمالية والعامة · المرافعات والمذكرات"],
    ],
    peopleContact: "للتواصل مع الفريق", footerIdentity: "شركة ربى الأزوري للمحاماة", legal: "معلومات الموقع", privacy: "الخصوصية", terms: "استخدام الموقع",
    privacyText: "لا يتضمن هذا النموذج المحلي نموذج إرسال أو أدوات تتبع خارجية. روابط الاتصال وواتساب تفتح خدمات خارج الموقع. سياسة الخصوصية النهائية قيد المراجعة.",
    termsText: "هذا عرض محلي قيد المراجعة. المحتوى تعريفي ولا يحل محل استشارة قانونية بشأن مسألة محددة. النصوص القانونية النهائية تتطلب اعتماد الشركة.",
    copyright: "© 2026 رُبى. جميع الحقوق محفوظة.",
  },
  en: {
    aboutLink: "Explore our approach", whyLabel: "Why Ruba", whyTitle: "Understand first.\nThen move forward.",
    whyIntro: "Legal work begins with listening. From reviewing the facts to discussing the options, we consider each matter in context.",
    principles: [
      ["Context before action", "We listen to your needs and review the details and documents to build a clear picture of the matter."],
      ["Clarity in the options", "We discuss the available legal routes and what each involves, so the next step is understood."],
      ["Care in the process", "We organise the work around the matter, with attention to drafting documents and following procedures."],
    ],
    peopleLabel: "Our people", peopleTitle: "People who see\nthe finer detail.", peopleIntro: "Complementary practice areas, connected by attention to each legal matter and the details behind it.",
    people: [
      ["Asmaa Abdulrahman Al-Talhi", "Lawyer", "Criminal matters · Advocacy and legal memoranda"],
      ["Amal Mansour Al-Otaibi", "Lawyer", "Commercial law · Companies, contracts and disputes"],
      ["Budoor Raddad Al-Rubaie", "Lawyer", "Labour and general matters · Advocacy and legal memoranda"],
    ],
    peopleContact: "Speak with the team", footerIdentity: "Ruba Al-Azouri Law Firm", legal: "Website information", privacy: "Privacy", terms: "Website use",
    privacyText: "This local preview has no submission form or external tracking tools. Telephone and WhatsApp links open external services. The final privacy policy is pending review.",
    termsText: "This is a local preview under review. The content is introductory and does not replace legal advice about a specific matter. Final legal wording requires the firm’s approval.",
    copyright: "© 2026 Ruba Law. All rights reserved.",
  },
} satisfies Record<Locale, object>;
