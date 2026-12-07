export const STATUSES = ["new", "in_progress", "closed"] as const;
export type LeadStatus = (typeof STATUSES)[number];

export const STATUS_LABELS: Record<LeadStatus, string> = {
  new: "Nouă",
  in_progress: "În lucru",
  closed: "Închisă",
};

export const INTERESTS = {
  analysis: "Analiza ideii de business",
  launch: "Deschiderea afacerii la cheie",
  support: "Suport continuu (personal, strategie)",
  unsure: "Încă nu știu — vreau o consultație",
} as const;
export type Interest = keyof typeof INTERESTS;

export type Lead = {
  id: string;
  created_at: string;
  name: string;
  phone: string;
  comment: string;
  interest: Interest | null;
  status: LeadStatus;
};

export function isStatus(v: unknown): v is LeadStatus {
  return typeof v === "string" && (STATUSES as readonly string[]).includes(v);
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleString("ro-MD", {
    timeZone: "Europe/Chisinau",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
