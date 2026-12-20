"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Icon from "./Icon";
import { saveResult } from "@/lib/cache";
import { extractTiktokUrl } from "@/lib/validate";
import type { TiktokApiResponse } from "@/lib/types";

export default function SearchForm() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [canPaste, setCanPaste] = useState(false);

  useEffect(() => {
    setCanPaste(Boolean(navigator.clipboard?.readText));
  }, []);

  async function pasteFromClipboard() {
    try {
      const text = await navigator.clipboard.readText();
      setValue(text);
      setError(null);
      inputRef.current?.focus();
    } catch {
      setError("Clipboard tidak bisa dibaca. Tempel link langsung di kolom");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    const trimmed = value.trim();

    if (!trimmed) {
      setError("Tempel link TikTok terlebih dahulu");
      return;
    }

    const link = extractTiktokUrl(trimmed);

    if (!link) {
      setError("Link harus berasal dari tiktok.com");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const response = await fetch(`/api/download/tiktok?url=${encodeURIComponent(link)}`);
      const json: TiktokApiResponse = await response.json();

      if (!response.ok || !json.success || !json.data) {
        setError(json.message || "Gagal mengambil data");
        setLoading(false);
        return;
      }

      saveResult(link, json.data);
      router.push(`/result?url=${encodeURIComponent(link)}`);
    } catch {
      setError("Koneksi bermasalah. Periksa internet lalu coba lagi");
      setLoading(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <Icon name="link" className="field-icon" />
        <input
          ref={inputRef}
          type="text"
          inputMode="url"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          placeholder="Link TikTok"
          aria-label="Link TikTok"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "link-error" : undefined}
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            if (error) setError(null);
          }}
        />
        {canPaste && !value && (
          <button type="button" className="btn-small" onClick={pasteFromClipboard}>
            Tempel
          </button>
        )}
      </div>

      {error && (
        <p className="form-error" id="link-error" role="alert">
          <Icon name="alert" size={16} />
          <span>{error}</span>
        </p>
      )}

      <button type="submit" className="btn btn-primary btn-block" disabled={loading} aria-busy={loading}>
        {loading ? (
          <>
            <span className="spinner" aria-hidden="true" />
            Memproses
          </>
        ) : (
          <>
            <Icon name="download" />
            Unduh
          </>
        )}
      </button>
    </form>
  );
}
