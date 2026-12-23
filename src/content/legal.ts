import type { Locale } from "@/lib/routes";
type LegalSection = { title: string; text: string };
// Final legal approval, controller details and retention arrangements remain in
// the internal approval register. Public copy describes the implemented site.
export const legal: Record<Locale, { privacy: LegalSection[]; terms: LegalSection[] }> = {
  ar: {
    privacy: [
      { title: "نطاق الإشعار", text: "يوضح هذا الإشعار كيفية استخدام الموقع وقنوات التواصل المتاحة فيه. لا يتطلب تصفح الموقع إنشاء حساب أو تعبئة نموذج إلكتروني." },
      { title: "المعلومات وقنوات التواصل", text: "يمكن الاتصال بالشركة عبر الهاتف أو واتساب. تعالج المعلومات التي تشاركها عبر هذه القنوات والخدمات. يمكن إعداد رسالة واتساب في نموذج التواصل ثم مراجعتها وإرسالها من التطبيق. لا يرسل النموذج البيانات إلى خادم الموقع. يرجى الاتفاق مع الشركة على وسيلة مناسبة قبل إرسال المستندات الحساسة." },
      { title: "التخزين والخدمات الخارجية", text: "تستضاف الخطوط والصور ضمن الموقع، ولا يستخدم الموقع أدوات تحليلات خارجية مضافة. يستخدم الموقع علامة مؤقتة في تخزين جلسة التبويب لمنع تكرار المقدمة، ولا تحتوي على بيانات تعريف شخصية. عند فتح واتساب تسري شروط الخدمة وإشعارات الخصوصية الخاصة بها." },
      { title: "استفسارات الخصوصية", text: "للاستفسار عن معالجة معلوماتك أو الاحتفاظ بها أو تقديم طلب متعلق بالخصوصية، يمكنك التواصل مع الشركة عبر الرقم المنشور في صفحة التواصل." },
    ],
    terms: [
      { title: "الغرض من الموقع", text: "تعرض الصفحات معلومات تعريفية عن الشركة ومجالات خدماتها وقنوات التواصل. المحتوى عام ولا يعد رأيا قانونيا خاصا بواقعة محددة، ولا يغني عن مراجعة مستندات المسألة وظروفها مع محام." },
      { title: "طلب الخدمة وقبول التكليف", text: "زيارة الموقع أو استخدام رابط اتصال لا تعني قبول الشركة تمثيلك أو تقديم خدمة محددة. يحدد نطاق أي عمل وأتعابه وترتيباته في اتفاق مستقل بعد مراجعة الطلب وقبوله. لا يقدم الموقع ضمانا بنتيجة قضية أو مدة لإنهاء إجراء." },
      { title: "استخدام المحتوى والهوية", text: "يخصص محتوى الموقع للتعريف بالخدمات. استخدام اسم الشركة أو شعارها أو إعادة نشر موادها يتطلب مراعاة الحقوق والحصول على الإذن المناسب." },
      { title: "الروابط وصحة المعلومات", text: "روابط الهاتف وواتساب وسائل للوصول إلى قنوات خارج الصفحة. قد تتغير ساعات العمل أو معلومات الخدمات؛ يرجى تأكيد التفاصيل عند التواصل." },
    ],
  },
  en: {
    privacy: [
      { title: "Scope of this notice", text: "This notice describes the website and its contact channels. Browsing the site does not require an account or submission form." },
      { title: "Information and contact channels", text: "You can contact the firm by telephone or WhatsApp. Information you share is handled through those channels and services. The enquiry form prepares a WhatsApp message for review and sending in the app. The form does not submit information to this website’s server. Agree a suitable channel with the firm before sending sensitive documents." },
      { title: "Storage and external services", text: "Fonts and images are served by the website. No external analytics tools have been added. The introduction uses a temporary tab-session storage flag to avoid replay, containing no personal identifiers. WhatsApp is an external service with its own terms and privacy notices." },
      { title: "Privacy enquiries", text: "For enquiries about the handling or retention of your information, or to make a privacy request, contact the firm through the number published on the contact page." },
    ],
    terms: [
      { title: "Purpose of the website", text: "These pages introduce the firm, its practice areas and contact channels. The content is general information, not advice on a specific matter, and does not replace a lawyer's review of the documents and circumstances." },
      { title: "Requests and engagement", text: "Visiting the website or following a contact link does not mean the firm has accepted representation or a particular service. Scope, fees and arrangements are established separately after a request is reviewed and accepted. The website promises no case outcome or procedural timescale." },
      { title: "Content and identity", text: "The content is provided to introduce the services. Use of the firm's name or logo and republication of materials require respect for applicable rights and appropriate permission." },
      { title: "Links and information", text: "Telephone and WhatsApp links reach channels outside the page. Hours and service information may change; confirm details when contacting the firm." },
    ],
  },
};
