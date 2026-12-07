import { INTERESTS, formatDate, type Lead } from "./leads";
import type { Locale } from "./i18n";

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export async function notifyTelegram(lead: Lead, locale: Locale = "ro") {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error("Telegram: lipsesc TELEGRAM_BOT_TOKEN sau TELEGRAM_CHAT_ID");
    return;
  }

  const text = [
    "🆕 <b>Cerere nouă — BizCheck</b>",
    "",
    `👤 <b>Nume:</b> ${esc(lead.name)}`,
    `📞 <b>Telefon:</b> ${esc(lead.phone)}`,
    `🎯 <b>Interes:</b> ${esc(lead.interest ? INTERESTS[lead.interest] : "—")}`,
    `🌐 <b>Limba site-ului:</b> ${locale === "ru" ? "rusă 🇷🇺" : "română 🇲🇩"}`,
    `💬 <b>Comentariu:</b> ${esc(lead.comment)}`,
    "",
    `🕒 ${formatDate(lead.created_at)}`,
    `🆔 ${lead.id}`,
  ].join("\n");

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML" }),
  });
  if (!res.ok) {
    console.error("Telegram error", res.status, await res.text());
  }
}
