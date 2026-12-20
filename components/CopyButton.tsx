"use client";
import { useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { useToast, useT } from "./Providers";

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  // fallback for non-secure contexts / older browsers
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;opacity:0;top:0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

export function CopyButton({ text, label, className = "btn btn-ghost" }: { text: string; label: ReactNode; className?: string }) {
  const [done, setDone] = useState(false);
  const toast = useToast();
  const { tr } = useT();
  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        const ok = await copyText(text);
        if (ok) {
          setDone(true);
          setTimeout(() => setDone(false), 1800);
          toast(tr("تم النسخ بنجاح: ", "Copied: ") + text);
        } else toast(tr("تعذّر النسخ، انسخ النص يدوياً: ", "Copy failed, copy manually: ") + text, "error");
      }}
    >
      {done ? <Check size={18} /> : <Copy size={18} />}
      {label}
    </button>
  );
}
