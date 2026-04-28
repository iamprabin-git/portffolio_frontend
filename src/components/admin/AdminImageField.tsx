"use client";

import { useRef, useState } from "react";
import type { UseFormRegister, UseFormSetValue, UseFormWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Props = {
  name: string;
  label: string;
  register: UseFormRegister<Record<string, string>>;
  setValue: UseFormSetValue<Record<string, string>>;
  watch: UseFormWatch<Record<string, string>>;
  placeholder?: string;
  allowManualUrl?: boolean;
};

export function AdminImageField({
  name,
  label,
  register,
  setValue,
  watch,
  placeholder,
  allowManualUrl = true,
}: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<"idle" | "uploading" | "error" | "ok">("idle");
  const value = watch(name);

  async function onFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setStatus("uploading");
    const fd = new FormData();
    fd.append("file", file);

    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      if (!res.ok) {
        setStatus("error");
        return;
      }
      const data = (await res.json()) as { url?: string };
      if (!data.url) {
        setStatus("error");
        return;
      }
      setValue(name, data.url, { shouldDirty: true, shouldTouch: true });
      setStatus("ok");
      window.setTimeout(() => setStatus("idle"), 2500);
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      {allowManualUrl ? (
        <Input id={name} {...register(name)} placeholder={placeholder ?? "https://… or upload below"} />
      ) : (
        <input type="hidden" {...register(name)} />
      )}
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="sr-only"
          onChange={onFileChange}
          aria-hidden
        />
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="w-full shrink-0 sm:w-auto"
          disabled={status === "uploading"}
          onClick={() => fileRef.current?.click()}
        >
          {status === "uploading" ? "Uploading…" : "Upload from computer"}
        </Button>
        {value?.trim() ? (
          <span className="text-xs text-muted-foreground break-all sm:max-w-[min(100%,280px)]">
            Current: {value.trim().slice(0, 80)}
            {value.trim().length > 80 ? "…" : ""}
          </span>
        ) : null}
        {status === "error" ? <span className="text-xs text-destructive">Upload failed — try a smaller JPG/PNG/WebP.</span> : null}
        {status === "ok" ? <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">URL filled from upload.</span> : null}
      </div>
    </div>
  );
}
