"use client";

import { useState } from "react";

interface CopyIpButtonProps {
  ipWithPort: string;
  label: string;
  copiedLabel: string;
}

export function CopyIpButton({ ipWithPort, label, copiedLabel }: CopyIpButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(ipWithPort);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex h-10 items-center justify-center rounded-md border border-border/70 bg-surface-2/70 px-4 text-sm font-medium text-foreground/85 transition-colors hover:text-foreground"
    >
      {copied ? copiedLabel : label}
    </button>
  );
}
