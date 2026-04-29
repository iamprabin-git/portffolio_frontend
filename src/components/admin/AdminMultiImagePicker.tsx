"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import type { UseFormRegister, UseFormSetValue, UseFormWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { isValidImageSrc } from "@/lib/is-valid-image-url";

type Props = {
  name: string;
  label: string;
  register: UseFormRegister<Record<string, string>>;
  setValue: UseFormSetValue<Record<string, string>>;
  watch: UseFormWatch<Record<string, string>>;
};

function splitRows(value: string | undefined): string[] {
  const rows = (value ?? "")
    .split(/\r?\n|,/)
    .map((item) => item.trim());
  return rows.length > 0 ? rows : [""];
}

export function AdminMultiImagePicker({ name, label, register, setValue, watch }: Props) {
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);
  const [uploadingMany, setUploadingMany] = useState(false);
  const [dragFromIndex, setDragFromIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [error, setError] = useState("");
  const fileRefs = useRef<Record<number, HTMLInputElement | null>>({});
  const multiFileRef = useRef<HTMLInputElement>(null);
  const raw = watch(name);
  const rows = useMemo(() => splitRows(raw), [raw]);

  function updateRows(nextRows: string[]) {
    const serialized = nextRows.map((row) => row.trim()).filter(Boolean).join("\n");
    setValue(name, serialized, { shouldDirty: true, shouldTouch: true });
  }

  function onChangeRow(index: number, value: string) {
    const nextRows = [...rows];
    nextRows[index] = value;
    updateRows(nextRows);
  }

  function onAddRow() {
    updateRows([...rows, ""]);
  }

  function onRemoveRow(index: number) {
    const nextRows = rows.filter((_, i) => i !== index);
    updateRows(nextRows.length > 0 ? nextRows : [""]);
  }

  function moveRow(fromIndex: number, toIndex: number) {
    if (fromIndex === toIndex) return;
    const nextRows = [...rows];
    const [moved] = nextRows.splice(fromIndex, 1);
    nextRows.splice(toIndex, 0, moved);
    updateRows(nextRows);
  }

  async function onFileChange(index: number, event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setError("");
    setUploadingIndex(index);

    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      if (!res.ok) {
        setError("Upload failed. Try a smaller JPG/PNG/WebP.");
        return;
      }
      const data = (await res.json()) as { url?: string };
      if (!data.url) {
        setError("Upload failed. No file URL returned.");
        return;
      }
      const nextRows = [...rows];
      nextRows[index] = data.url;
      updateRows(nextRows);
    } catch {
      setError("Upload failed. Please try again.");
    } finally {
      setUploadingIndex(null);
    }
  }

  async function onMultiFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (files.length === 0) return;

    setError("");
    setUploadingMany(true);

    const uploadedUrls: string[] = [];
    try {
      for (const file of files) {
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
        if (!res.ok) {
          setError("Some files failed to upload. Please retry failed files.");
          continue;
        }
        const data = (await res.json()) as { url?: string };
        if (data.url) {
          uploadedUrls.push(data.url);
        } else {
          setError("Some files failed to upload. Please retry failed files.");
        }
      }

      if (uploadedUrls.length > 0) {
        const existing = rows.map((row) => row.trim()).filter(Boolean);
        updateRows([...existing, ...uploadedUrls]);
      }
    } catch {
      setError("Bulk upload failed. Please try again.");
    } finally {
      setUploadingMany(false);
    }
  }

  return (
    <div className="space-y-3">
      <Label>{label}</Label>
      <input type="hidden" {...register(name)} />
      <div className="space-y-3">
        <input
          ref={multiFileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          multiple
          className="sr-only"
          onChange={(event) => void onMultiFileChange(event)}
          aria-hidden
        />
        {rows.map((url, index) => (
          <div
            key={`${name}-row-${index}`}
            draggable
            onDragStart={() => {
              setDragFromIndex(index);
              setDragOverIndex(index);
            }}
            onDragOver={(event) => {
              event.preventDefault();
              if (dragOverIndex !== index) setDragOverIndex(index);
            }}
            onDrop={(event) => {
              event.preventDefault();
              if (dragFromIndex != null) {
                moveRow(dragFromIndex, index);
              }
              setDragFromIndex(null);
              setDragOverIndex(null);
            }}
            onDragEnd={() => {
              setDragFromIndex(null);
              setDragOverIndex(null);
            }}
            className={`rounded-lg border p-3 ${
              dragOverIndex === index && dragFromIndex !== index ? "border-primary ring-2 ring-primary/20" : ""
            }`}
          >
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input
                value={url}
                onChange={(event) => onChangeRow(index, event.target.value)}
                placeholder={`Image URL #${index + 1}`}
              />
              <div className="flex gap-2">
                <Button type="button" variant="outline" size="sm" className="cursor-grab active:cursor-grabbing">
                  Drag
                </Button>
                <input
                  ref={(el) => {
                    fileRefs.current[index] = el;
                  }}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  className="sr-only"
                  onChange={(event) => void onFileChange(index, event)}
                  aria-hidden
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => fileRefs.current[index]?.click()}
                  disabled={uploadingIndex === index}
                >
                  {uploadingIndex === index ? "Uploading..." : "Upload"}
                </Button>
                <Button type="button" variant="outline" size="sm" onClick={() => onRemoveRow(index)}>
                  Remove
                </Button>
              </div>
            </div>
            {isValidImageSrc(url) ? (
              <div className="relative mt-3 h-20 w-20 overflow-hidden rounded-md border">
                <Image src={url} alt={`Blog image ${index + 1}`} fill className="object-cover" sizes="80px" />
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <Button type="button" variant="outline" size="sm" onClick={onAddRow}>
          Add image
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => multiFileRef.current?.click()}
          disabled={uploadingMany}
        >
          {uploadingMany ? "Uploading files..." : "Upload multiple files"}
        </Button>
        <p className="text-xs text-muted-foreground">Drag rows to reorder gallery thumbnails.</p>
        {error ? <p className="text-xs text-destructive">{error}</p> : null}
      </div>
    </div>
  );
}
