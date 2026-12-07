import { STATUS_LABELS, type LeadStatus } from "@/lib/leads";

const styles: Record<LeadStatus, string> = {
  new: "bg-sky-100 text-sky-700",
  in_progress: "bg-amber-100 text-amber-800",
  closed: "bg-slate-200 text-slate-600",
};

export default function StatusBadge({ status }: { status: LeadStatus }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status]}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}
