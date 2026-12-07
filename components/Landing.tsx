import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import { DICTS, HOME, LOCALES, type Locale } from "@/lib/i18n";
import { CONTACT } from "@/lib/contact";

const CASHFLOW = [-90, -75, -62, -50, -40, -31, -23, -16, -10, -5, -1, 3, 8, 14, 20, 27, 34, 41, 49, 57, 65, 73, 82, 90];

export default function Landing({ locale }: { locale: Locale }) {
  const t = DICTS[locale];

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#" className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">B</span>
            BizCheck
          </a>
          <nav className="hidden gap-6 text-sm font-medium text-slate-600 lg:flex">
            <a href="#analiza" className="hover:text-indigo-600">{t.nav.analysis}</a>
            <a href="#cum" className="hover:text-indigo-600">{t.nav.how}</a>
            <a href="#servicii" className="hover:text-indigo-600">{t.nav.services}</a>
            <a href="#preturi" className="hover:text-indigo-600">{t.nav.pricing}</a>
            <a href="#contacte" className="hover:text-indigo-600">{t.nav.contacts}</a>
          </nav>
          <div className="flex items-center gap-2 sm:gap-4">
            <a href={CONTACT.phoneHref} className="hidden text-sm font-semibold text-slate-800 hover:text-indigo-600 md:block">
              {CONTACT.phone}
            </a>
            <LangSwitch current={locale} />
            <a
              href="#cerere"
              className="hidden rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 sm:block"
            >
              {t.nav.cta}
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO */}
        <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50 to-slate-50">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2">
            <div>
              <p className="mb-4 inline-block rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700">
                {t.hero.badge}
              </p>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
                {t.hero.title1} <span className="text-indigo-600">{t.hero.title2}</span>
              </h1>
              <p className="mt-6 text-lg text-slate-600">{t.hero.sub}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#cerere"
                  className="rounded-xl bg-indigo-600 px-6 py-4 text-center text-lg font-semibold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-700"
                >
                  {t.hero.cta}
                </a>
                <a
                  href="#analiza"
                  className="rounded-xl bg-white px-6 py-4 text-center text-lg font-semibold text-slate-800 ring-1 ring-slate-300 hover:bg-slate-50"
                >
                  {t.hero.cta2}
                </a>
              </div>
            </div>

            {/* Example report card */}
            <div className="rounded-3xl bg-white p-6 shadow-2xl ring-1 ring-slate-200 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{t.report.example}</p>
                  <p className="text-lg font-bold text-slate-900">{t.report.name}</p>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
                  {t.report.verdict}
                </span>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <Metric label={t.report.score} value="78/100" />
                <Metric label={t.report.payback} value={t.report.paybackValue} />
                <Metric label={t.report.profit} value="≈ 2 100 €" />
                <Metric label={t.report.competitors} value="9" />
              </div>
              <div className="mt-6">
                <p className="mb-2 text-sm font-medium text-slate-600">{t.report.cashflow}</p>
                <div className="flex h-28 items-end gap-1">
                  {CASHFLOW.map((v, i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded-sm ${v < 0 ? "bg-rose-300" : "bg-emerald-400"}`}
                      style={{ height: `${Math.max(Math.abs(v), 4)}%` }}
                    />
                  ))}
                </div>
                <div className="mt-1 flex justify-between text-xs text-slate-400">
                  <span>{t.report.month1}</span>
                  <span>{t.report.month24}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ANALYSIS */}
        <section id="analiza" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
          <SectionTitle kicker={t.analysis.kicker} title={t.analysis.title} sub={t.analysis.sub} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.analysis.items.map((a) => (
              <div key={a.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <div className="text-3xl">{a.icon}</div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{a.title}</h3>
                <p className="mt-2 text-slate-600">{a.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* HOW */}
        <section id="cum" className="scroll-mt-20 bg-slate-900 py-20 text-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle kicker={t.how.kicker} title={t.how.title} dark />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {t.how.steps.map((s, i) => (
                <div key={s.title} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500 font-bold">{i + 1}</div>
                  <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-slate-300">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="servicii" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
          <SectionTitle kicker={t.services.kicker} title={t.services.title} sub={t.services.sub} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.services.items.map((s) => (
              <div key={s.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <div className="text-3xl">{s.icon}</div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{s.title}</h3>
                <ul className="mt-3 space-y-2 text-slate-600">
                  {s.items.map((it) => (
                    <li key={it} className="flex gap-2">
                      <span className="text-indigo-600">✓</span>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* PRICING */}
        <section id="preturi" className="scroll-mt-20 bg-white py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle kicker={t.pricing.kicker} title={t.pricing.title} />
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {t.pricing.plans.map((p) => (
                <div
                  key={p.name}
                  className={`flex flex-col rounded-3xl p-8 ring-1 ${
                    p.highlight
                      ? "bg-indigo-600 text-white shadow-2xl shadow-indigo-600/30 ring-indigo-600 lg:-translate-y-2"
                      : "bg-slate-50 text-slate-900 ring-slate-200"
                  }`}
                >
                  <h3 className="text-xl font-bold">{p.name}</h3>
                  <p className="mt-2 text-3xl font-extrabold">{p.price}</p>
                  <p className={`mt-2 ${p.highlight ? "text-indigo-100" : "text-slate-600"}`}>{p.desc}</p>
                  <ul className="mt-6 flex-1 space-y-2">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2">
                        <span>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#cerere"
                    className={`mt-8 rounded-xl px-5 py-3 text-center font-semibold ${
                      p.highlight ? "bg-white text-indigo-700 hover:bg-indigo-50" : "bg-indigo-600 text-white hover:bg-indigo-700"
                    }`}
                  >
                    {t.pricing.choose}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FORM */}
        <section id="cerere" className="scroll-mt-20 bg-gradient-to-b from-slate-50 to-indigo-50 py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <SectionTitle kicker={t.request.kicker} title={t.request.title} sub={t.request.sub} left />
              <div className="mt-10 space-y-4">
                {t.faq.map((f) => (
                  <details key={f.q} className="group rounded-2xl bg-white p-5 ring-1 ring-slate-200">
                    <summary className="cursor-pointer list-none font-semibold text-slate-900">
                      <span className="mr-2 text-indigo-600 group-open:hidden">+</span>
                      <span className="mr-2 hidden text-indigo-600 group-open:inline">−</span>
                      {f.q}
                    </summary>
                    <p className="mt-3 text-slate-600">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
            <LeadForm locale={locale} />
          </div>
        </section>

        {/* CONTACTS */}
        <section id="contacte" className="scroll-mt-20 bg-slate-900 py-20 text-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle kicker={t.contacts.kicker} title={t.contacts.title} dark />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <ContactCard icon="📍" label={t.contacts.office}>
                <p>{CONTACT.address[locale]}</p>
                <a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-indigo-300 hover:underline">
                  {t.contacts.map} →
                </a>
              </ContactCard>
              <ContactCard icon="📞" label={t.contacts.phone}>
                <a href={CONTACT.phoneHref} className="text-lg font-semibold hover:text-indigo-300">{CONTACT.phone}</a>
              </ContactCard>
              <ContactCard icon="✉️" label={t.contacts.email}>
                <a href={`mailto:${CONTACT.email}`} className="hover:text-indigo-300">{CONTACT.email}</a>
              </ContactCard>
              <ContactCard icon="🕘" label={t.contacts.hours}>
                <p>{t.contacts.hoursValue}</p>
              </ContactCard>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-center text-sm text-slate-500 sm:flex-row sm:px-6 sm:text-left">
          <p>© 2026 BizCheck. {t.footer.rights}</p>
          <p>
            {CONTACT.address[locale]} ·{" "}
            <a href={CONTACT.phoneHref} className="hover:text-indigo-600">{CONTACT.phone}</a>
          </p>
        </div>
      </footer>
    </>
  );
}

function LangSwitch({ current }: { current: Locale }) {
  return (
    <div className="flex rounded-lg bg-slate-100 p-0.5 text-xs font-bold" aria-label="Language">
      {LOCALES.map((l) => (
        <Link
          key={l}
          href={HOME[l]}
          hrefLang={l}
          aria-current={l === current ? "page" : undefined}
          className={`rounded-md px-2.5 py-1.5 uppercase ${l === current ? "bg-white text-indigo-700 shadow-sm" : "text-slate-500 hover:text-slate-900"}`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}

function ContactCard({ icon, label, children }: { icon: string; label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
      <div className="text-2xl">{icon}</div>
      <p className="mt-3 text-sm text-slate-400">{label}</p>
      <div className="mt-1">{children}</div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 text-xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

function SectionTitle({ kicker, title, sub, dark, left }: { kicker: string; title: string; sub?: string; dark?: boolean; left?: boolean }) {
  return (
    <div className={left ? "" : "mx-auto max-w-2xl text-center"}>
      <p className={`text-sm font-semibold uppercase tracking-wider ${dark ? "text-indigo-300" : "text-indigo-600"}`}>{kicker}</p>
      <h2 className={`mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl ${dark ? "text-white" : "text-slate-900"}`}>{title}</h2>
      {sub && <p className={`mt-4 text-lg ${dark ? "text-slate-300" : "text-slate-600"}`}>{sub}</p>}
    </div>
  );
}
