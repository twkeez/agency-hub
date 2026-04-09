"use client";

import { useActionState } from "react";
import { createClientAction } from "@/lib/actions/clients";
import { initialFormState } from "@/lib/actions/client-intake-state";

const label =
  "block text-[10px] font-medium uppercase tracking-wider text-zinc-500";
const input =
  "mt-1 w-full rounded-lg border border-zinc-700/80 bg-zinc-950/50 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500/50 focus:outline-none focus:ring-1 focus:ring-indigo-500/30";

export function AddClientForm() {
  const [state, formAction, pending] = useActionState(
    createClientAction,
    initialFormState,
  );

  return (
    <form action={formAction} className="space-y-5">
      {state.message ? (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {state.message}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="client_name" className={label}>
            Client name <span className="text-red-400">*</span>
          </label>
          <input
            id="client_name"
            name="client_name"
            required
            autoComplete="organization"
            className={input}
            placeholder="Acme Realty"
          />
        </div>
        <div>
          <label htmlFor="website" className={label}>
            Website
          </label>
          <input
            id="website"
            name="website"
            type="url"
            className={input}
            placeholder="https://example.com"
          />
        </div>
        <div>
          <label htmlFor="health_status" className={label}>
            Health status
          </label>
          <select
            id="health_status"
            name="health_status"
            className={input}
            defaultValue="green"
          >
            <option value="green">Green — healthy</option>
            <option value="yellow">Yellow — watch</option>
            <option value="red">Red — attention</option>
          </select>
        </div>
        <div>
          <label htmlFor="primary_contact" className={label}>
            Primary contact
          </label>
          <input
            id="primary_contact"
            name="primary_contact"
            className={input}
            placeholder="Name"
          />
        </div>
        <div>
          <label htmlFor="contact_email" className={label}>
            Email
          </label>
          <input
            id="contact_email"
            name="contact_email"
            type="email"
            className={input}
            placeholder="name@company.com"
          />
        </div>
        <div>
          <label htmlFor="contact_phone" className={label}>
            Phone
          </label>
          <input
            id="contact_phone"
            name="contact_phone"
            className={input}
            placeholder="555-0100"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="account_manager" className={label}>
            Account manager
          </label>
          <input
            id="account_manager"
            name="account_manager"
            className={input}
            placeholder="Internal owner"
          />
        </div>
        <div className="sm:col-span-2">
          <span className={label}>Active services</span>
          <div className="mt-2 flex flex-wrap gap-4">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-300">
              <input
                type="checkbox"
                name="seo_active"
                className="rounded border-zinc-600 bg-zinc-900 text-indigo-500"
              />
              SEO
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-300">
              <input
                type="checkbox"
                name="ppc_active"
                className="rounded border-zinc-600 bg-zinc-900 text-indigo-500"
              />
              PPC
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-300">
              <input
                type="checkbox"
                name="smm_active"
                className="rounded border-zinc-600 bg-zinc-900 text-indigo-500"
              />
              SMM
            </label>
          </div>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="notes" className={label}>
            Notes
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={3}
            className={input}
            placeholder="Internal repository notes…"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {pending ? "Saving…" : "Create client"}
      </button>
    </form>
  );
}
