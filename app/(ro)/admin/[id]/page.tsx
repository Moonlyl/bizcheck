import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase";
import { STATUSES, STATUS_LABELS, INTERESTS, formatDate, type Lead } from "@/lib/leads";
import { updateStatus } from "../actions";
import AdminHeader from "@/components/admin/AdminHeader";
import StatusBadge from "@/components/admin/StatusBadge";

export default function LeadPage({ params }: PageProps<"/admin/[id]">) {
  return (
    <>
      <AdminHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
        <Link href="/admin" className="text-sm text-indigo-600 hover:underline">
          ← Toate cererile
        </Link>
        <Suspense fallback={<p className="mt-6 text-slate-500">Se încarcă…</p>}>
          <LeadDetails params={params} />
        </Suspense>
      </main>
    </>
  );
}

async function LeadDetails({ params }: { params: PageProps<"/admin/[id]">["params"] }) {
  await requireAdmin();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();

  const { data: lead } = await supabaseAdmin().from("leads").select("*").eq("id", id).maybeSingle<Lead>();
  if (!lead) notFound();

  return (
    <div className="mt-4 rounded-3xl bg-white p-6 ring-1 ring-slate-200 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{lead.name}</h1>
          <p className="mt-1 text-sm text-slate-500">Primită: {formatDate(lead.created_at)}</p>
        </div>
        <StatusBadge status={lead.status} />
      </div>

      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-slate-50 p-4">
          <dt className="text-xs text-slate-500">Telefon</dt>
          <dd className="mt-1 font-semibold">
            <a href={`tel:${lead.phone}`} className="text-indigo-600 hover:underline">{lead.phone}</a>
          </dd>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4">
          <dt className="text-xs text-slate-500">Interes</dt>
          <dd className="mt-1 font-semibold text-slate-900">{lead.interest ? INTERESTS[lead.interest] : "—"}</dd>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4 sm:col-span-2">
          <dt className="text-xs text-slate-500">Comentariu</dt>
          <dd className="mt-1 whitespace-pre-wrap text-slate-800">{lead.comment}</dd>
        </div>
      </dl>

      <div className="mt-8">
        <p className="text-sm font-medium text-slate-700">Schimbă statusul</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {STATUSES.map((s) => (
            <form key={s} action={updateStatus}>
              <input type="hidden" name="id" value={lead.id} />
              <input type="hidden" name="status" value={s} />
              <button
                disabled={lead.status === s}
                className="rounded-xl px-4 py-2 text-sm font-semibold ring-1 ring-slate-300 hover:bg-slate-50 disabled:bg-indigo-600 disabled:text-white disabled:ring-indigo-600"
              >
                {STATUS_LABELS[s]}
              </button>
            </form>
          ))}
        </div>
      </div>
    </div>
  );
}
