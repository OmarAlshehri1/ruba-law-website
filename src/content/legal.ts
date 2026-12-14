import type { Locale } from "@/lib/routes";
type LegalSection = { title: string; text: string };
export const legal: Record<Locale, { note: string; privacy: LegalSection[]; terms: LegalSection[] }> = {
  ar: {
    note: "مسودة للمراجعة والاعتماد من الشركة ومستشارها القانوني قبل النشر العام. تعكس المعلومات التقنية النموذج المحلي الحالي، وقد تتغير عند الإطلاق.",
    privacy: [
      { title: "نطاق هذا الإشعار", text: "يوضح هذا الإشعار طريقة عمل صفحات الموقع وقنوات التواصل الظاهرة في النموذج المحلي. لم تضف في هذه المرحلة نماذج إرسال أو حسابات مستخدمين أو أدوات تتبع خارجية. تحتاج سياسة الموقع المنشور إلى اعتماد هوية الجهة المسؤولة وبيانات التواصل النهائية." },
      { title: "المعلومات وقنوات التواصل", text: "يمكن الاتصال برقم الشركة المنشور أو الانتقال إلى واتساب. أي معلومات ترسلها عبر الهاتف أو واتساب تعالج عبر تلك القنوات والخدمات، ولا ترسل من خلال نموذج داخل هذا الموقع. تجنب إرسال مستندات حساسة قبل الاتفاق على قناة مناسبة لتبادلها." },
      { title: "الملفات والخدمات الخارجية", text: "تستضاف الخطوط والصور المستخدمة في النموذج محليا، ولا توجد أدوات تحليلات خارجية مضافة. تستخدم مقدمة الموقع علامة مؤقتة في تخزين جلسة التبويب لتجنب إعادة تشغيلها، ولا تتضمن العلامة بيانات تعريف شخصية. عند اختيار رابط واتساب تفتح خدمة خارج الموقع وتسري شروطها وإشعاراتها. لم تعتمد بعد ترتيبات الاستضافة النهائية أو سياسة سجلات الخادم وملفات تعريف الارتباط للإطلاق." },
      { title: "الاحتفاظ والحماية وطلبات الخصوصية", text: "تحتاج مدد الاحتفاظ بالمعلومات، وآلية الحماية، وصلاحيات الوصول وإجراءات طلبات الخصوصية إلى توثيق واعتماد الشركة قبل الإطلاق. للاستفسار عن التواصل المناسب بشأن معلوماتك، يمكنك استخدام رقم الشركة المنشور في صفحة التواصل. لا تفترض هذه المسودة وجود آلية تشغيلية لم تعتمد بعد." },
      { title: "تحديث الإشعار", text: "تراجع هذه المسودة عند اعتماد الاستضافة أو إضافة نموذج تواصل أو أداة قياس. تنشر النسخة المعتمدة وتاريخ سريانها عند الإطلاق؛ تاريخ هذه المراجعة المحلية هو 14 ديسمبر 2026." },
    ],
    terms: [
      { title: "الغرض من الموقع", text: "تعرض الصفحات معلومات تعريفية عن الشركة ومجالات خدماتها وقنوات التواصل. المحتوى عام ولا يعد رأيا قانونيا خاصا بواقعة محددة، ولا يغني عن مراجعة مستندات المسألة وظروفها مع محام." },
      { title: "طلب الخدمة وقبول التكليف", text: "زيارة الموقع أو استخدام رابط اتصال لا تعني قبول الشركة تمثيلك أو تقديم خدمة محددة. يحدد نطاق أي عمل وأتعابه وترتيباته في اتفاق مستقل بعد مراجعة الطلب وقبوله. لا يقدم الموقع ضمانا بنتيجة قضية أو مدة لإنهاء إجراء." },
      { title: "استخدام المحتوى والهوية", text: "يخصص محتوى الموقع للتعريف بالخدمات. استخدام اسم الشركة أو شعارها أو إعادة نشر موادها يتطلب مراعاة الحقوق والحصول على الإذن المناسب. حقوق الصورة المقدمة من العميل وأذونات استخدامها ما زالت ضمن متطلبات الاعتماد قبل النشر." },
      { title: "الروابط وصحة المعلومات", text: "روابط الهاتف وواتساب وسائل للوصول إلى قنوات خارج الصفحة. قد تتغير ساعات العمل أو معلومات الخدمات؛ يرجى تأكيد التفاصيل عند التواصل. لا يتضمن النموذج خدمة دفع أو حجز مؤكد أو نموذج إرسال يعمل في الخلفية." },
      { title: "المراجعة القانونية والتعديلات", text: "هذه صياغة أولية للمراجعة. تحتاج بنود المسؤولية والقانون الواجب التطبيق وأي أحكام تعاقدية إضافية إلى اعتماد مستشار الشركة قبل النشر العام. لا يفترض هذا النص ولاية قضائية أو تنازلا عن حقوق لم يعتمد صراحة." },
    ],
  },
  en: {
    note: "Draft for approval by the firm and its legal adviser before public release. Technical statements describe the current local preview and may change at launch.",
    privacy: [
      { title: "Scope of this notice", text: "This notice describes the pages and contact channels in the local preview. No submission forms, user accounts or external tracking tools have been added in this phase. The published policy requires approval of the controller's identity and final contact details." },
      { title: "Information and contact channels", text: "You can call the published number or open WhatsApp. Information you send through telephone or WhatsApp is handled through those channels and services, rather than a form on this website. Avoid sending sensitive documents before agreeing a suitable channel for exchange." },
      { title: "Files and external services", text: "Fonts and images are hosted locally in this preview and no external analytics tools have been added. The brand introduction uses a temporary tab-session storage flag to avoid replay; the flag contains no personal identifiers. Choosing WhatsApp opens an external service with its own terms and notices. Final hosting, server-log and cookie arrangements have not yet been approved for launch." },
      { title: "Retention, protection and privacy requests", text: "Retention periods, safeguards, access permissions and privacy-request procedures require documentation and approval by the firm before launch. Use the published telephone number on the contact page to ask about the appropriate contact for your information. This draft does not imply that an unapproved operational process is already in place." },
      { title: "Updates to this notice", text: "This draft should be reviewed when hosting is approved or a contact form or measurement tool is added. An approved version and effective date will be published at launch. This local draft was reviewed on 14 December 2026." },
    ],
    terms: [
      { title: "Purpose of the website", text: "These pages introduce the firm, its practice areas and contact channels. The content is general information, not advice on a specific matter, and does not replace a lawyer's review of the documents and circumstances." },
      { title: "Requests and engagement", text: "Visiting the website or following a contact link does not mean the firm has accepted representation or a particular service. Scope, fees and arrangements are established separately after a request is reviewed and accepted. The website promises no case outcome or procedural timescale." },
      { title: "Content and identity", text: "The content is provided to introduce the services. Use of the firm's name or logo and republication of materials require respect for applicable rights and appropriate permission. Rights and permissions for the client-supplied image remain part of pre-release approval." },
      { title: "Links and information", text: "Telephone and WhatsApp links reach channels outside the page. Hours and service information may change; confirm details when contacting the firm. The preview provides no payment service, confirmed booking or background submission form." },
      { title: "Legal review and amendments", text: "This is draft wording for review. Liability, applicable law and additional contractual provisions require the firm's legal adviser's approval before public release. No unapproved jurisdiction or waiver of rights is assumed here." },
    ],
  },
};
