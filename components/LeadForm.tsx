"use client";

import { useActionState } from "react";
import { submitLead, type FormState } from "@/app/actions";
import { DICTS, type Locale } from "@/lib/i18n";

const initial: FormState = { ok: false };

export default function LeadForm({ locale }: { locale: Locale }) {
  const [state, action, pending] = useActionState(submitLead, initial);
  const t = DICTS[locale].form;

  if (state.ok) {
    return (
      <div className="rounded-3xl bg-white p-8 text-center shadow-xl ring-1 ring-slate-200" role="status">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-3xl">✓</div>
        <h3 className="text-2xl font-bold text-slate-900">{t.successTitle}</h3>
        <p className="mt-3 text-slate-600">{t.successText}</p>
      </div>
    );
  }

  const v = state.values;
  const err = state.errors ?? {};
  const field =
    "mt-1 w-full rounded-xl border bg-white px-4 py-3 text-slate-900 outline-none transition focus:ring-2 focus:ring-indigo-500";
  const border = (bad?: string) => (bad ? "border-rose-400" : "border-slate-300");

  return (
    <form action={action} noValidate className="space-y-5 rounded-3xl bg-white p-6 shadow-xl ring-1 ring-slate-200 sm:p-8">
      <input type="hidden" name="locale" value={locale} />
      {/* honeypot: hidden from people, bots fill it */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div>
        <label htmlFor="name" className="text-sm font-medium text-slate-700">{t.name} *</label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          defaultValue={v?.name}
          aria-invalid={!!err.name}
          className={`${field} ${border(err.name)}`}
          placeholder={t.namePh}
        />
        {err.name && <p className="mt-1 text-sm text-rose-600">{err.name}</p>}
      </div>

      <div>
        <label htmlFor="phone" className="text-sm font-medium text-slate-700">{t.phone} *</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          defaultValue={v?.phone}
          aria-invalid={!!err.phone}
          className={`${field} ${border(err.phone)}`}
          placeholder="+373 69 123 456"
        />
        {err.phone && <p className="mt-1 text-sm text-rose-600">{err.phone}</p>}
      </div>

      <div>
        <label htmlFor="interest" className="text-sm font-medium text-slate-700">{t.interest}</label>
        <select id="interest" name="interest" defaultValue={v?.interest || "analysis"} className={`${field} border-slate-300`}>
          {Object.entries(t.interests).map(([k, label]) => (
            <option key={k} value={k}>{label}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="comment" className="text-sm font-medium text-slate-700">{t.comment} *</label>
        <textarea
          id="comment"
          name="comment"
          rows={4}
          defaultValue={v?.comment}
          aria-invalid={!!err.comment}
          className={`${field} ${border(err.comment)} resize-y`}
          placeholder={t.commentPh}
        />
        {err.comment && <p className="mt-1 text-sm text-rose-600">{err.comment}</p>}
      </div>

      {state.message && !state.ok && (
        <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700" role="alert">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-indigo-600 px-6 py-4 text-lg font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-700 disabled:opacity-60"
      >
        {pending ? t.sending : t.submit}
      </button>
      <p className="text-center text-xs text-slate-500">{t.consent}</p>
    </form>
  );
}
