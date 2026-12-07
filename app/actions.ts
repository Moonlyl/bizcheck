"use server";

import { supabaseAdmin } from "@/lib/supabase";
import { notifyTelegram } from "@/lib/telegram";
import { INTERESTS, type Interest, type Lead } from "@/lib/leads";
import { DICTS, isLocale } from "@/lib/i18n";

export type FormState = {
  ok: boolean;
  message?: string;
  errors?: Partial<Record<"name" | "phone" | "comment", string>>;
  values?: { name: string; phone: string; comment: string; interest: string };
};

export async function submitLead(_prev: FormState, formData: FormData): Promise<FormState> {
  const localeRaw = formData.get("locale");
  const locale = isLocale(localeRaw) ? localeRaw : "ro";
  const e = DICTS[locale].form.errors;

  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const comment = String(formData.get("comment") ?? "").trim();
  const interestRaw = String(formData.get("interest") ?? "");
  const honeypot = String(formData.get("website") ?? "");
  const values = { name, phone, comment, interest: interestRaw };

  // Bots fill hidden fields: pretend success, store nothing.
  if (honeypot) return { ok: true };

  const errors: FormState["errors"] = {};
  if (name.length < 2) errors.name = e.nameShort;
  else if (name.length > 80) errors.name = e.nameLong;

  const digits = phone.replace(/[\s\-()]/g, "");
  if (!phone) errors.phone = e.phoneEmpty;
  else if (!/^\+?\d{8,15}$/.test(digits)) errors.phone = e.phoneBad;

  if (comment.length < 10) errors.comment = e.commentShort;
  else if (comment.length > 2000) errors.comment = e.commentLong;

  if (Object.keys(errors).length) {
    return { ok: false, errors, values, message: e.check };
  }

  const interest: Interest | null = interestRaw in INTERESTS ? (interestRaw as Interest) : null;

  try {
    const { data, error } = await supabaseAdmin()
      .from("leads")
      .insert({ name, phone: digits, comment, interest })
      .select()
      .single<Lead>();
    if (error) throw error;

    try {
      await notifyTelegram(data, locale);
    } catch (err) {
      // The lead is already saved; a Telegram failure must not fail the form.
      console.error("Telegram notify failed", err);
    }
  } catch (err) {
    console.error("Lead insert failed", err);
    return { ok: false, values, message: e.server };
  }

  return { ok: true };
}
