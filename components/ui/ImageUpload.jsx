"use client";

import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { FiImage, FiUploadCloud, FiX } from "react-icons/fi";

// upload a file to imgbb (through /api/upload) or paste an image link
export default function ImageUpload({ value, onChange, allowUrl = true, label = "Image", shape = "circle" }) {
  const inputRef = useRef(null);
  const [mode, setMode] = useState("upload");
  const [uploading, setUploading] = useState(false);

  const handleFile = async (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file");
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      toast.error("Image must be smaller than 4 MB");
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("image", file);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      onChange(data.url);
      toast.success("Image uploaded");
    } catch (error) {
      toast.error(error.message || "Upload failed");
    }
    setUploading(false);
  };

  const previewShape = shape === "circle" ? "rounded-full" : "rounded-xl";

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="label-text text-sm font-medium">{label}</span>
        {allowUrl && (
          <div className="join">
            <button
              type="button"
              onClick={() => setMode("upload")}
              className={`join-item btn btn-xs ${mode === "upload" ? "btn-primary" : "btn-ghost"}`}
            >
              Upload
            </button>
            <button
              type="button"
              onClick={() => setMode("url")}
              className={`join-item btn btn-xs ${mode === "url" ? "btn-primary" : "btn-ghost"}`}
            >
              Paste link
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center gap-4">
        <div
          className={`relative grid h-16 w-16 shrink-0 place-items-center overflow-hidden border border-base-300 bg-base-200 ${previewShape}`}
        >
          {value ? (
            <>
              <img src={value} alt="Preview" className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => onChange("")}
                className="absolute right-0.5 top-0.5 rounded-full bg-base-100/90 p-0.5"
                aria-label="Remove image"
              >
                <FiX className="text-xs" />
              </button>
            </>
          ) : (
            <FiImage className="text-xl text-base-content/40" />
          )}
        </div>

        {mode === "upload" ? (
          <div className="flex-1">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="btn btn-outline btn-sm w-full border-dashed"
            >
              {uploading ? (
                <span className="loading loading-spinner loading-xs" />
              ) : (
                <FiUploadCloud />
              )}
              {uploading ? "Uploading..." : value ? "Change image" : "Choose an image"}
            </button>
            <p className="mt-1 text-xs text-base-content/50">PNG or JPG, up to 4 MB</p>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
          </div>
        ) : (
          <input
            type="url"
            placeholder="https://..."
            className="input input-bordered input-sm flex-1"
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        )}
      </div>
    </div>
  );
}
