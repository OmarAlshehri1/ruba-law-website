import { EnquiryForm } from "./enquiry-form";
import { StructuredData } from "./structured-data";
import Image from "next/image";
import { getCopy, serviceIds, type ServiceId } from "@/content/site";
import { homepage } from "@/content/homepage";
import { practice } from "@/content/practice";
import { legal } from "@/content/legal";
import { contact, type Locale } from "@/lib/routes";
import { pageLabels, pagePath, type PageId } from "@/lib/pages";
import { Header } from "./header";
import { SiteFooter } from "./homepage-sections";
import { MotionScene } from "./motion-scene";
import { Arrow, ColumnMotif } from "./icons";

function Photo({ locale }: { locale: Locale }) {
  return <figure className="firm-photo">
    <picture><source type="image/avif" srcSet={[640,960,1440,1920].map(w=>`/concepts/cinematic-library/ruba-library-${w}.avif ${w}w`).join(", ")} sizes="(max-width:767px) 600px, 960px"/>
      <Image src="/concepts/cinematic-library/ruba-library-960.webp" alt={locale === "ar" ? "مشهد معماري لمكتبة ومكتب يتضمن شعار الشركة" : "Architectural scene of a library and desk featuring the firm’s symbol"} width={960} height={538} loading="lazy" unoptimized />
    </picture>
  </figure>;
}
function ContactLink({ locale, label }: { locale: Locale; label?: string }) {
  return <a className="text-link" href={pagePath(locale, "contact")}>{label || getCopy(locale).consultation}<Arrow diagonal /></a>;
}
function Label({ children }: { children: string }) {
  return <div className="section-label"><span className="tiny-square" aria-hidden="true" />{children}</div>;
}
function PageHeading({ locale, id, title, intro }: { locale: Locale; id: PageId; title: string; intro: string }) {
  return <section className={`internal-heading heading-${id}`}>
    <nav className="breadcrumbs" aria-label={locale === "ar" ? "مسار الصفحة" : "Breadcrumb"}>
      <a href={pagePath(locale, "home")}>{pageLabels[locale].home}</a><span aria-hidden="true">/</span>
      {serviceIds.includes(id as ServiceId) && <><a href={pagePath(locale, "services")}>{pageLabels[locale].services}</a><span aria-hidden="true">/</span></>}
      <span aria-current="page">{title}</span>
    </nav>
    <div className="internal-title-layout"><h1>{title}</h1><p>{intro}</p></div>
    <div className="internal-heading-art" aria-hidden="true"><i data-internal-plane/><i data-internal-plane/><i data-internal-plane/></div>
  </section>;
}
function FirmValues({ locale }: { locale: Locale }) {
  const h = homepage[locale];
  return <section id="approach" className="firm-principles section-pad"><h2>{h.whyTitle}</h2><p>{h.whyIntro}</p><div className="firm-principle-grid">{h.principles.map(([title,text])=><article key={title}><i data-editorial-rule aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></section>;
}
function Firm({ locale }: { locale: Locale }) {
  const t = getCopy(locale);
  return <>
    <PageHeading locale={locale} id="firm" title={pageLabels[locale].firm} intro={t.introText}/>
    <section className="firm-editorial section-pad">
      <div className="firm-statement"><h2>{locale === "ar" ? "خدمات الشركة" : "Our legal services"}</h2><p>{locale === "ar" ? "تشمل مجالات عمل الشركة الاستشارات وصياغة العقود والتوثيق والتمثيل القضائي. من الطائف، تبدأ مناقشة كل طلب بفهم موضوعه والمستندات المرتبطة به." : "The firm's practice includes advice, contracts, documentation and judicial representation. Based in Taif, discussion of each request starts with its subject and supporting documents."}</p><a className="text-link" href={pagePath(locale,"services")}>{t.servicesLabel}<Arrow diagonal/></a></div>
      <Photo locale={locale}/>
    </section>
    <section className="firm-purpose section-pad">
      <article><h2>{locale === "ar" ? "رسالة الشركة" : "Our mission"}</h2><p>{locale === "ar" ? "حماية مصالح العملاء من خلال الخدمات القانونية والاستشارات والتمثيل القضائي." : "Protect clients’ interests through legal advice, services and representation."}</p></article>
      <article><h2>{locale === "ar" ? "أهداف الشركة" : "Our objectives"}</h2><p>{locale === "ar" ? "السعي لتحقيق العدالة وصون حقوق العملاء وتقديم الحلول القانونية المناسبة لهم." : "Pursue justice, protect clients’ rights and provide appropriate legal solutions."}</p></article>
    </section>
    <FirmValues locale={locale}/>
    <section className="firm-working section-pad"><h2>{locale === "ar" ? "نهج العمل" : "Our approach"}</h2><p>{locale === "ar" ? "تبدأ مناقشة الطلب بفهم موضوعه والمستندات المرتبطة به، وتحديد نطاق الخدمة المناسبة وفق طبيعة المسألة." : "Discussion begins with the subject and relevant documents, followed by identifying the appropriate scope of legal support for the matter."}</p><ContactLink locale={locale}/></section>
    <TeamProfiles locale={locale}/>
    <section className="internal-next section-pad"><div><a className="text-link" href={pagePath(locale,"team")}>{locale === "ar" ? "صفحة فريق العمل" : "Team profiles"}<Arrow diagonal/></a></div></section>
  </>;
}
function TeamProfiles({ locale }: { locale: Locale }) {
  const h=homepage[locale];
  const bios=locale==="ar" ? ["تهتم بالقضايا الجنائية، من إعداد المذكرات والمرافعات إلى التمثيل أمام المحاكم والنيابات وجهات التحقيق.","يشمل عملها القانون التجاري وتأسيس الشركات والعقود والمنازعات، إضافة إلى مسائل التجارة الإلكترونية والملكية الفكرية.","تهتم بالقضايا العمالية والعامة والتمثيل أمام المحاكم واللجان العمالية وإعداد المذكرات."] : ["Her work focuses on criminal matters, advocacy and preparation of submissions before courts, prosecution offices and investigative authorities.","Her work covers commercial law, company formation, contracts and disputes, alongside e-commerce and intellectual property matters.","Her work focuses on labour and general matters, representation before courts and labour committees, and preparation of submissions."];
  return <section id="people" className="team-roster section-pad" aria-label={h.peopleLabel}><h2>{h.peopleLabel}</h2><p>{h.peopleIntro}</p>{h.people.map(([name,role,scope],i)=><article className={`team-profile profile-${i+1}`} key={name}><i data-editorial-rule aria-hidden="true"/><div><span className="eyebrow">{role}</span><h2>{name}</h2><p className="profile-scope">{scope}</p></div><div className="profile-bio"><p>{bios[i]}</p><ContactLink locale={locale} label={h.peopleContact}/></div></article>)}</section>;
}
function Team({ locale }: { locale: Locale }) {
  return <><PageHeading locale={locale} id="team" title={pageLabels[locale].team} intro={homepage[locale].peopleIntro}/>
    <TeamProfiles locale={locale}/>
    <FirmValues locale={locale}/>
    <section className="team-closing section-pad"><h2>{locale==="ar"?"تواصل مع فريق العمل":"Contact our team"}</h2><ContactLink locale={locale}/></section>
  </>;
}
function Services({ locale }: { locale: Locale }) {
  const t=getCopy(locale);
  return <><PageHeading locale={locale} id="services" title={pageLabels[locale].services} intro={t.servicesIntro}/>
    <section className="practice-index section-pad">
      <div className="practice-directory">{serviceIds.map((id,i)=><article id={`practice-${id}`} className={`practice-entry practice-entry-${i+1}`} key={id}><div className="practice-entry-art" aria-hidden="true"><i data-internal-plane/><i data-internal-plane/></div><h2>{t.serviceCopy[id].title}</h2><p>{t.serviceCopy[id].summary}</p><ul className="practice-card-scopes" role="list">{practice[locale][id].scopes.map(scope => <li key={scope}>{scope}</li>)}</ul><a className="text-link" href={pagePath(locale,id)}>{locale==="ar"?"تفاصيل الخدمة":"Explore this service"}<Arrow diagonal/></a></article>)}</div>
    </section><section className="practice-contact section-pad"><h2>{locale==="ar"?"الاستشارات القانونية":"Legal consultations"}</h2><ContactLink locale={locale}/></section>
  </>;
}
function Service({ locale, id }: { locale: Locale; id: ServiceId }) {
  const t=getCopy(locale),d=practice[locale][id],index=serviceIds.indexOf(id),related=[serviceIds[(index+1)%7],serviceIds[(index+2)%7]];
  return <><PageHeading locale={locale} id={id} title={t.serviceCopy[id].title} intro={t.serviceCopy[id].summary}/>
    <section className={`practice-detail detail-${index%3} section-pad`}><aside><a className="text-link" href={pagePath(locale,"services")}>{pageLabels[locale].services}<Arrow/></a></aside><div className="detail-main"><Label>{locale==="ar"?"نطاق الخدمة":"Scope of support"}</Label><p className="detail-context">{d.context}</p><ul className="scope-list">{d.scopes.map((scope)=><li key={scope}><i data-editorial-rule aria-hidden="true"/><h2>{scope}</h2></li>)}</ul></div></section>
    <section className="preparation section-pad"><div><h2>{locale==="ar"?"المعلومات المطلوبة":"Information to prepare"}</h2><p>{locale==="ar"?"يمكن أن تساعدك هذه القائمة الأولية على ترتيب المعلومات. لا ترسل مستندات حساسة قبل الاتفاق على قناة مناسبة، وتأكد من إبلاغ الفريق بأي موعد قريب.":"This initial checklist can help organise the information. Agree a suitable channel before sending sensitive documents, and tell the team about any approaching date."}</p></div><ol>{d.prepare.map(item=><li key={item}>{item}</li>)}</ol><ContactLink locale={locale}/></section>
    <section className="related-practices section-pad"><h2>{locale==="ar"?"مجالات ذات صلة":"Related practice areas"}</h2>{related.map(other=><a key={other} href={pagePath(locale,other)}>{t.serviceCopy[other].title}<Arrow diagonal/></a>)}</section>
  </>;
}
function Contact({ locale }: { locale: Locale }) {
  const t=getCopy(locale);
  return <><PageHeading locale={locale} id="contact" title={pageLabels[locale].contact} intro={locale==="ar"?"حدثنا عن موضوعك، لنناقش ما تحتاجه والخطوة التالية.":"Tell us about your matter, so we can discuss what you need and the next step."}/>
    <section className="contact-direct section-pad"><div><Label>{t.call}</Label><a className="direct-phone" href={`tel:${contact.phone}`}><bdi>{contact.displayPhone}</bdi><Arrow diagonal/></a><a className="text-link" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">{t.whatsapp}<Arrow diagonal/></a></div><div className="contact-address"><ColumnMotif/><h2>{t.addressLabel}</h2><p>{t.address}</p></div></section>
    <EnquiryForm locale={locale}/>
    <section className="office-visit section-pad"><div><h2>{locale==="ar"?"أوقات زيارة المكتب":"Office visits"}</h2><p>{locale==="ar"?"يرجى التواصل لتأكيد الموعد وتحديد طريقة الاجتماع المناسبة قبل زيارة المكتب.":"Please contact the firm to confirm a time and agree the appropriate meeting arrangement before visiting."}</p></div><ul className="office-hours">{t.hours.map(hours=><li key={hours}>{hours}</li>)}</ul></section>
    <section className="contact-guidance section-pad"><h2>{locale==="ar"?"عند التواصل لأول مرة":"When contacting us for the first time"}</h2><p>{locale==="ar"?"اذكر طبيعة المسألة ووسيلة التواصل المناسبة وأي مواعيد مرتبطة بها. نوصي بعدم إرسال مستندات أو بيانات حساسة عبر قناة لم تتفق عليها مع الفريق. ":"Describe the matter, your preferred contact method and any relevant dates. Avoid sending sensitive documents or personal information through a channel not yet agreed with the team. "}</p></section>
  </>;
}
function LegalPage({ locale, id }: { locale: Locale; id: "privacy"|"terms" }) {
  const t=legal[locale];
  return <><PageHeading locale={locale} id={id} title={pageLabels[locale][id]} intro={locale==="ar"?"معلومات عن استخدام الموقع وقنوات التواصل.":"Information about website use and contact channels."}/>
    <div className="legal-document section-pad"><aside><nav aria-label={locale==="ar"?"محتويات الصفحة":"On this page"}>{t[id].map((s,i)=><a key={s.title} href={`#legal-${i+1}`}>{s.title}</a>)}</nav><ContactLink locale={locale}/></aside><div>{t[id].map((section,i)=><section id={`legal-${i+1}`} className="legal-section" key={section.title}><i data-editorial-rule aria-hidden="true"/><h2>{section.title}</h2><p>{section.text}</p></section>)}</div></div>
  </>;
}
export function InternalPage({ locale, id }: { locale: Locale; id: Exclude<PageId,"home"> }) {
  return <><StructuredData locale={locale} id={id}/><Header locale={locale} pageId={id}/><MotionScene key={`${locale}-${id}`}><main id="main" className={`internal-page page-${id}`} tabIndex={-1}>
    {id==="firm"?<Firm locale={locale}/>:id==="team"?<Team locale={locale}/>:id==="services"?<Services locale={locale}/>:id==="contact"?<Contact locale={locale}/>:id==="privacy"||id==="terms"?<LegalPage locale={locale} id={id}/>:<Service locale={locale} id={id}/>}
  </main></MotionScene><SiteFooter locale={locale} pageId={id}/></>;
}
