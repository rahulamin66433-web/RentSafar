"use client";
import { useState } from "react";
import { isValidPhone } from "@/lib/booking";
import { waHref } from "@/lib/site";

export default function ContactForm({ whatsapp }: { whatsapp: string }) {
  const [errors, setErrors] = useState<{ name?: string; phone?: string; message?: string }>({});

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const [name, phone, message] = [get("name"), get("phone"), get("message")];
    const found = {
      name: name.length < 2 ? "Enter your name." : undefined,
      phone: !isValidPhone(phone) ? "Enter a valid 10-digit mobile number." : undefined,
      message: message.length < 5 ? "Tell us how we can help." : undefined,
    };
    setErrors(found);
    if (Object.values(found).some(Boolean)) return;
    window.location.assign(waHref(whatsapp, `Hi Rent Safar,\n${message}\n\nName: ${name}\nMobile: ${phone}`));
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-left">
      <label className="block"><span className="label">Name</span>
        <input name="name" autoComplete="name" maxLength={80} className="input" aria-invalid={Boolean(errors.name)} />
        {errors.name && <span className="error">{errors.name}</span>}
      </label>
      <label className="block"><span className="label">Mobile number</span>
        <input name="phone" type="tel" autoComplete="tel" maxLength={20} className="input" aria-invalid={Boolean(errors.phone)} />
        {errors.phone && <span className="error">{errors.phone}</span>}
      </label>
      <label className="block"><span className="label">Message</span>
        <textarea name="message" rows={4} maxLength={600} className="input" aria-invalid={Boolean(errors.message)} />
        {errors.message && <span className="error">{errors.message}</span>}
      </label>
      <button className="btn btn-navy w-full py-3">Send on WhatsApp</button>
    </form>
  );
}
