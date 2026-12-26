import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { breadcrumbSchema, type Crumb, type QA } from "@/lib/seo";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
      <ol className="flex flex-wrap items-center gap-1">
        {crumbs.map((c, i) => (
          <li key={c.path} className="flex items-center gap-1">
            {i > 0 && <ChevronRight aria-hidden className="size-4" />}
            {i === crumbs.length - 1 ? (
              <span aria-current="page" className="font-semibold text-navy">{c.name}</span>
            ) : (
              <Link href={c.path} className="hover:text-brand">{c.name}</Link>
            )}
          </li>
        ))}
      </ol>
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </nav>
  );
}

export function SectionHeading({ eyebrow, title, text, dark = false }: { eyebrow: string; title: string; text?: string; dark?: boolean }) {
  return (
    <div className="reveal mb-10 max-w-2xl">
      <p className="mb-2 text-sm font-bold uppercase tracking-widest text-brand">{eyebrow}</p>
      <h2 className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${dark ? "text-white" : "text-navy"}`}>{title}</h2>
      {text && <p className={`mt-3 ${dark ? "text-slate-400" : "text-slate-600"}`}>{text}</p>}
    </div>
  );
}

export function FaqList({ faqs }: { faqs: QA[] }) {
  return (
    <div className="space-y-3">
      {faqs.map((f) => (
        <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-navy">
            <h3>{f.q}</h3>
            <ChevronDown aria-hidden className="size-5 shrink-0 transition group-open:rotate-180" />
          </summary>
          <p className="mt-3 text-slate-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
