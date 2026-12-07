import Link from "next/link";
import { logout } from "@/app/(ro)/admin/actions";

export default function AdminHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/admin" className="flex items-center gap-2 font-bold text-slate-900">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">B</span>
          Cereri
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/" className="text-slate-500 hover:text-slate-900">
            Site
          </Link>
          <form action={logout}>
            <button className="rounded-lg px-3 py-1.5 font-medium text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50">
              Ieșire
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
