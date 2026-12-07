import { Suspense } from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase";
import { STATUSES, STATUS_LABELS, INTERESTS, formatDate, isStatus, type Lead } from "@/lib/leads";
import AdminHeader from "@/components/admin/AdminHeader";
import StatusBadge from "@/components/admin/StatusBadge";

export default function AdminPage({ searchParams }: PageProps<"/admin">) {
  return (
    <>
      <AdminHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        <Suspense fallback={<p className="text-slate-500">Se încarcă…</p>}>
          <Leads searchParams={searchParams} />
        </Suspense>
      </main>
    </>
  );
}

async function Leads({ searchParams }: { searchParams: PageProps<"/admin">["searchParams"] }) {
  await requireAdmin();
  const sp = await searchParams;
  const filter = isStatus(sp.status) ? sp.status : null;

  const db = supabaseAdmin();
  let query = db.from("leads").select("*").order("created_at", { ascending: false }).limit(500);
  if (filter) query = query.eq("status", filter);
  const [{ data, error }, counts] = await Promise.all([query.returns<Lead[]>(), countByStatus()]);

  if (error) {
    return <p className="rounded-xl bg-rose-50 p-4 text-rose-700">Eroare la încărcare: {error.message}</p>;
  }
  const leads = data ?? [];
  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  const tab = (href: string, label: string, n: number, active: boolean) => (
    <Link
      key={href}
      href={href}
      className={`rounded-full px-4 py-2 text-sm font-medium ring-1 ${
        active ? "bg-indigo-600 text-white ring-indigo-600" : "bg-white text-slate-700 ring-slate-300 hover:bg-slate-50"
      }`}
    >
      {label} <span className={active ? "text-indigo-200" : "text-slate-400"}>{n}</span>
    </Link>
  );

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Cereri</h1>
        <nav className="flex flex-wrap gap-2" aria-label="Filtru după status">
          {tab("/admin", "Toate", total, !filter)}
          {STATUSES.map((s) => tab(`/admin?status=${s}`, STATUS_LABELS[s], counts[s], filter === s))}
        </nav>
      </div>

      {leads.length === 0 ? (
        <p className="mt-10 rounded-2xl bg-white p-10 text-center text-slate-500 ring-1 ring-slate-200">
          Nu sunt cereri{filter ? ` cu statusul „${STATUS_LABELS[filter]}”` : ""}.
        </p>
      ) : (
        <>
          {/* desktop table */}
          <div className="mt-6 hidden overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-medium">Data</th>
                  <th className="px-4 py-3 font-medium">Nume</th>
                  <th className="px-4 py-3 font-medium">Telefon</th>
                  <th className="px-4 py-3 font-medium">Comentariu</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {leads.map((l) => (
                  <tr key={l.id} className="hover:bg-indigo-50/40">
                    <td className="whitespace-nowrap px-4 py-3 text-slate-500">
                      <Link href={`/admin/${l.id}`} className="block">{formatDate(l.created_at)}</Link>
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-900">
                      <Link href={`/admin/${l.id}`} className="hover:text-indigo-600">{l.name}</Link>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <a href={`tel:${l.phone}`} className="text-indigo-600 hover:underline">{l.phone}</a>
                    </td>
                    <td className="max-w-sm px-4 py-3 text-slate-600">
                      <Link href={`/admin/${l.id}`} className="line-clamp-2">
                        {l.interest && <span className="font-medium text-slate-800">{INTERESTS[l.interest]}: </span>}
                        {l.comment}
                      </Link>
                    </td>
                    <td className="px-4 py-3"><StatusBadge status={l.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* mobile cards */}
          <ul className="mt-6 space-y-3 md:hidden">
            {leads.map((l) => (
              <li key={l.id}>
                <Link href={`/admin/${l.id}`} className="block rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-slate-900">{l.name}</p>
                    <StatusBadge status={l.status} />
                  </div>
                  <p className="mt-1 text-sm text-slate-500">{formatDate(l.created_at)} · {l.phone}</p>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-600">{l.comment}</p>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

async function countByStatus() {
  const db = supabaseAdmin();
  const results = await Promise.all(
    STATUSES.map((s) => db.from("leads").select("id", { count: "exact", head: true }).eq("status", s)),
  );
  return Object.fromEntries(STATUSES.map((s, i) => [s, results[i].count ?? 0])) as Record<(typeof STATUSES)[number], number>;
}
