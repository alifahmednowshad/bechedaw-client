"use client";

import { useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { toast } from "sonner";

export function ImageUploader({
  value,
  onChange,
  max = 4,
}: {
  value: string[];
  onChange: (urls: string[]) => void;
  max?: number;
}) {
  const [uploading, setUploading] = useState(false);

  const onFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (!files.length) return;
    if (value.length + files.length > max) {
      toast.error(`You can upload up to ${max} image${max > 1 ? "s" : ""}`);
      return;
    }
    setUploading(true);
    const urls: string[] = [];
    for (const file of files) {
      const fd = new FormData();
      fd.append("image", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        toast.error(json?.error ?? "Upload failed");
        continue;
      }
      urls.push(json.url);
    }
    setUploading(false);
    if (urls.length) onChange([...value, ...urls]);
  };

  return (
    <div className="flex flex-wrap gap-3">
      {value.map((url) => (
        <div
          key={url}
          className="relative size-24 overflow-hidden rounded-lg border"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt="" className="size-full object-cover" />
          <button
            type="button"
            onClick={() => onChange(value.filter((u) => u !== url))}
            aria-label="Remove image"
            className="absolute right-1 top-1 rounded-full bg-black/60 p-1 text-white hover:bg-black"
          >
            <X className="size-3" />
          </button>
        </div>
      ))}
      {value.length < max && (
        <label className="flex size-24 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed text-xs text-muted-foreground hover:border-primary hover:text-primary">
          {uploading ? (
            <span className="size-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          ) : (
            <>
              <ImagePlus className="size-5" />
              Upload
            </>
          )}
          <input
            type="file"
            accept="image/*"
            multiple={max > 1}
            className="hidden"
            disabled={uploading}
            onChange={onFiles}
          />
        </label>
      )}
    </div>
  );
}
