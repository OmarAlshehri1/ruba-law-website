"use client";

import type { FormEvent } from "react";
import { contact, type Locale } from "@/lib/routes";

export function EnquiryForm({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  function continueToWhatsApp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      `${ar ? "الاسم" : "Name"}: ${data.get("name")}`,
      `${ar ? "رقم الجوال" : "Phone"}: ${data.get("phone")}`,
      data.get("email") ? `${ar ? "البريد الإلكتروني" : "Email"}: ${data.get("email")}` : "",
      String(data.get("message") ?? ""),
    ].filter(Boolean).join("\n");
    const url = new URL(contact.whatsapp);
    url.searchParams.set("text", message);
    window.location.assign(url.toString());
  }

  return (
    <section className="contact-enquiry section-pad" aria-labelledby="enquiry-title">
      <div>
        <h2 id="enquiry-title">{ar ? "طلب استشارة" : "Request a consultation"}</h2>
        <p>{ar ? "أعد رسالة للتواصل عبر واتساب. يمكنك مراجعتها قبل إرسالها من التطبيق. يرجى عدم إرفاق معلومات أو مستندات حساسة." : "Prepare a WhatsApp message. You can review it before sending it in the app. Please avoid including sensitive information or documents."}</p>
      </div>
      <noscript><style>{".contact-enquiry form { display: none; }"}</style><a href={contact.whatsapp}>{ar ? "راسلنا عبر واتساب" : "Message on WhatsApp"}</a></noscript>
      <form method="post" onSubmit={continueToWhatsApp}>
        <label>{ar ? "الاسم الكامل" : "Full name"}<input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>{ar ? "رقم الجوال" : "Phone number"}<input name="phone" type="tel" dir="ltr" autoComplete="tel" required maxLength={30} /></label>
        <label>{ar ? "البريد الإلكتروني (اختياري)" : "Email (optional)"}<input name="email" type="email" dir="ltr" autoComplete="email" maxLength={150} /></label>
        <label>{ar ? "موضوع الاستشارة" : "Enquiry"}<textarea name="message" required maxLength={1500} rows={4} /></label>
        <button type="submit">{ar ? "المتابعة عبر واتساب" : "Continue via WhatsApp"}</button>
      </form>
    </section>
  );
}
