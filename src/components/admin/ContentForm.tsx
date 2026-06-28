"use client";

import { useActionState, useEffect } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";

type Field = {
  name: string;
  label: string;
  type?: "text" | "url" | "date" | "textarea" | "select" | "checkbox" | "number";
  required?: boolean;
  options?: string[];
  placeholder?: string;
};

type FormState = {
  ok: boolean;
  message: string;
  errors?: Record<string, string[] | undefined>;
};

const initialState: FormState = { ok: true, message: "" };

export function ContentForm({
  fields,
  defaults,
  action,
  cancelHref,
  submitLabel,
}: {
  fields: Field[];
  defaults?: Record<string, string | number | boolean | null | undefined>;
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  cancelHref: string;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState(action, initialState);
  const { register, setValue } = useForm({ defaultValues: defaults });

  useEffect(() => {
    const title = String(defaults?.title ?? defaults?.name ?? "");
    const slug = String(defaults?.slug ?? "");
    if (!slug && title) {
      setValue("slug", title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""));
    }
  }, [defaults, setValue]);

  return (
    <form action={formAction} className="rounded-lg border border-[rgba(157,255,63,0.18)] bg-[#0B0F0D] p-5 md:p-7">
      {!state.ok && (
        <div className="mb-5 rounded-md border border-[rgba(157,255,63,0.22)] bg-[rgba(157,255,63,0.08)] p-4 text-sm text-white/80">
          {state.message}
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        {fields.map((field) => {
          const error = state.errors?.[field.name]?.[0];
          const commonClass =
            "mt-2 w-full rounded-md border border-[rgba(157,255,63,0.18)] bg-[#050806] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/28 focus:border-[#9DFF3F]";

          if (field.type === "checkbox") {
            return (
              <label key={field.name} className="flex items-center gap-3 rounded-md border border-[rgba(157,255,63,0.14)] bg-white/[0.03] px-4 py-3 text-sm font-bold uppercase tracking-[0.08em] text-white/72">
                <input type="checkbox" {...register(field.name)} defaultChecked={Boolean(defaults?.[field.name])} className="h-4 w-4 accent-[#9DFF3F]" />
                {field.label}
              </label>
            );
          }

          return (
            <label key={field.name} className={field.type === "textarea" ? "md:col-span-2" : ""}>
              <span className="text-[11px] font-black uppercase tracking-[0.14em] text-white/58">{field.label}</span>
              {field.type === "textarea" ? (
                <textarea
                  {...register(field.name, { required: field.required })}
                  name={field.name}
                  defaultValue={String(defaults?.[field.name] ?? "")}
                  placeholder={field.placeholder}
                  rows={6}
                  className={commonClass}
                />
              ) : field.type === "select" ? (
                <select {...register(field.name)} name={field.name} defaultValue={String(defaults?.[field.name] ?? field.options?.[0] ?? "")} className={commonClass}>
                  {field.options?.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  {...register(field.name, { required: field.required })}
                  name={field.name}
                  type={field.type ?? "text"}
                  defaultValue={String(defaults?.[field.name] ?? "")}
                  placeholder={field.placeholder}
                  className={commonClass}
                />
              )}
              {error && <span className="mt-2 block text-xs text-[#B6FF5C]">{error}</span>}
            </label>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link href={cancelHref} className="inline-flex h-11 items-center justify-center rounded-full border border-white/15 px-6 text-[12px] font-black uppercase tracking-[0.12em] text-white/65 transition-colors hover:border-[#9DFF3F]/40 hover:text-[#9DFF3F]">
          Cancel
        </Link>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-11 items-center justify-center rounded-full bg-[#9DFF3F] px-6 text-[12px] font-black uppercase tracking-[0.12em] text-black transition-opacity disabled:opacity-60"
        >
          {pending ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
