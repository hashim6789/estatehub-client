"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef } from "react";
import { useForm, type DefaultValues, type FieldValues, type Path, type Resolver } from "react-hook-form";
import { FileImage, X } from "lucide-react";
import type { ZodType } from "zod";
import type { FieldDef } from "./types";
import { SHARED_UI } from "@/src/constants";

type Props<T extends FieldValues> = {
  schema: ZodType<T>;
  defaultValues: DefaultValues<T>;
  fields: FieldDef<T>[];
  onSubmit: (data: T) => Promise<void> | void;
  submitLabel: string;
  serverError?: string | null;
  loading?: boolean;
  resetOnSuccess?: boolean;
};

const fileKey = (f: File) => `${f.name}-${f.size}-${f.lastModified}`;

export function FormBuilder<T extends FieldValues>({
  schema,
  defaultValues,
  fields,
  onSubmit,
  submitLabel,
  serverError,
  loading,
  resetOnSuccess,
}: Props<T>) {
  const form = useForm<T>({
    resolver: zodResolver(schema as unknown as never) as unknown as Resolver<T>,
    defaultValues,
  });
  const fileInputs = useRef<Record<string, HTMLInputElement | null>>({});

  useEffect(() => {
    form.reset(defaultValues);
  }, [JSON.stringify(defaultValues)]);

  const submit = form.handleSubmit(async (data) => {
    await onSubmit(data);
    if (resetOnSuccess) {
      form.reset(defaultValues);
      Object.values(fileInputs.current).forEach((el) => { if (el) el.value = ""; });
    }
  });

  const inputCls =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100";
  const err = (name: string) =>
    (form.formState.errors as Record<string, { message?: string } | undefined>)[name]?.message;

  const getFiles = (name: string): File[] => {
    const v = form.watch(name as Path<T>) as unknown;
    if (Array.isArray(v)) return v.filter((x): x is File => x instanceof File);
    if (v instanceof File) return [v];
    return [];
  };

  const setFiles = (name: string, files: File[], multiple?: boolean) => {
    form.setValue(name as Path<T>, (multiple ? files : files[0] ?? undefined) as unknown as T[Path<T>], { shouldValidate: true, shouldDirty: true });
    if (!files.length && fileInputs.current[name]) fileInputs.current[name]!.value = "";
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      {serverError && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{serverError}</p>}

      {fields.map((f) => (
        <div key={f.name}>
          {f.type !== "checkbox" && (
            <label className="mb-2 block text-sm font-medium text-gray-700">{f.label}</label>
          )}

          {f.type === "textarea" ? (
            <textarea
              {...form.register(f.name as Path<T>)}
              placeholder={f.placeholder}
              rows={f.rows ?? 4}
              disabled={f.disabled || loading}
              className={inputCls}
            />
          ) : f.type === "select" ? (
            <select {...form.register(f.name as Path<T>)} disabled={f.disabled || loading} className={inputCls}>
              <option value="">{f.placeholder ?? SHARED_UI.SELECT}</option>
              {(f.options ?? []).map((o) => (
                <option key={String(o.value)} value={String(o.value)}>
                  {o.label}
                </option>
              ))}
            </select>
          ) : f.type === "checkbox" ? (
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
              <input
                type="checkbox"
                {...form.register(f.name as Path<T>)}
                disabled={f.disabled || loading}
                className="h-4 w-4 rounded border-gray-300"
              />
              {f.label}
            </label>
          ) : f.type === "file" ? (
            <div>
              <input
                ref={(el) => { fileInputs.current[f.name] = el; }}
                type="file"
                accept={f.accept}
                multiple={f.multiple}
                disabled={f.disabled || loading}
                className={inputCls}
                onChange={(e) => {
                  const picked = e.target.files ? Array.from(e.target.files) : [];
                  if (!picked.length) return;
                  const current = f.multiple ? getFiles(f.name) : [];
                  const merged = [...current];
                  picked.forEach((file) => {
                    if (!merged.some((m) => fileKey(m) === fileKey(file))) merged.push(file);
                  });
                  setFiles(f.name, f.multiple ? merged : [picked[0]], f.multiple);
                  e.target.value = "";
                }}
              />
              {getFiles(f.name).length > 0 && (
                <div className="mt-3 space-y-2">
                  {getFiles(f.name).map((file) => (
                    <div key={fileKey(file)} className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 px-3 py-2">
                      <div className="flex min-w-0 items-center gap-2 text-sm text-gray-700">
                        <FileImage size={18} className="shrink-0 text-blue-600" />
                        <span className="truncate">{file.name}</span>
                        <span className="shrink-0 text-xs text-gray-400">{(file.size / 1024).toFixed(0)} {SHARED_UI.FILE_SIZE_UNIT}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setFiles(f.name, getFiles(f.name).filter((x) => fileKey(x) !== fileKey(file)), f.multiple)}
                        className="ml-3 rounded p-1 text-gray-500 hover:bg-gray-200 hover:text-red-600"
                        aria-label={`${SHARED_UI.REMOVE} ${file.name}`}
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <input
              {...form.register(f.name as Path<T>, f.type === "number" ? { valueAsNumber: true } : undefined)}
              type={f.type}
              placeholder={f.placeholder}
              min={f.min}
              max={f.max}
              step={f.step}
              disabled={f.disabled || loading}
              className={inputCls}
            />
          )}

          {err(f.name) && <p className="mt-1 text-sm text-red-500">{err(f.name)}</p>}
        </div>
      ))}

      <button
        type="submit"
        disabled={form.formState.isSubmitting || loading}
        className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
      >
        {form.formState.isSubmitting || loading ? SHARED_UI.PLEASE_WAIT : submitLabel}
      </button>
    </form>
  );
}
