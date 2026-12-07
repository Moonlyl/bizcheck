"use client";

import { useActionState } from "react";
import { login } from "../actions";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, {});

  return (
    <main className="flex flex-1 items-center justify-center bg-slate-100 px-4 py-16">
      <form action={action} className="w-full max-w-sm space-y-5 rounded-3xl bg-white p-8 shadow-xl ring-1 ring-slate-200">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-xl font-bold text-white">
            B
          </div>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">Admin BizCheck</h1>
          <p className="mt-1 text-sm text-slate-500">Intră pentru a vedea cererile</p>
        </div>
        <div>
          <label htmlFor="password" className="text-sm font-medium text-slate-700">
            Parolă
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        {state.error && <p className="rounded-xl bg-rose-50 px-4 py-2 text-sm text-rose-700">{state.error}</p>}
        <button
          disabled={pending}
          className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {pending ? "Se verifică…" : "Intră"}
        </button>
      </form>
    </main>
  );
}
