"use client";

import { useEffect, useState } from "react";

interface CrtOverlayProps {
  enabled?: boolean;
}

export default function CrtOverlay({ enabled = true }: CrtOverlayProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none" aria-hidden="true">
      {/* Minimal subtle scanline pattern */}
      <div
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0)_50%,rgba(0,0,0,0.16)_50%)] bg-[length:100%_3px] opacity-25"
        style={{ backgroundAttachment: "fixed" }}
      />

      {/* Very faint edge vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_80%,rgba(0,0,0,0.35)_100%)]" />
    </div>
  );
}
