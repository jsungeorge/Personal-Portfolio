import { SITE_CONFIG } from "@/lib/constants";

export function StatusBadge() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-sm text-muted">
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-dot opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-dot" />
      </span>
      {SITE_CONFIG.status}
    </div>
  );
}
