"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/**
 * Copies the exact verified enquiry message, and always shows it in full so the
 * visitor can select it by hand when the clipboard API is blocked.
 */
export function CopyMessage({
  message,
  label = "Copy this message",
  showText = true,
}: {
  message: string;
  label?: string;
  showText?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <button type="button" onClick={copy} className="btn btn-sm">
        {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
        {copied ? "Copied" : label}
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Message copied to clipboard" : ""}
      </span>
      {showText && (
        <p className="mt-2 select-all rounded-[10px] border border-line bg-paper p-3 text-[0.74rem] leading-relaxed text-muted">
          {message}
        </p>
      )}
    </div>
  );
}
