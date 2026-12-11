import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export type StatusSource = { host: string; endpoint: string };

type Status = "up" | "down" | "unknown" | "paused" | "maintenance";

// The planned Seer JSON badge: /badge/<endpoint>/json (see Seer's README to-do).
type SeerBadge = {
  key: string;
  name: string;
  status: Status;
  uptime: number;
  checks: number;
  range: string;
};

const RANGE = "30d";

const DOT: Record<Status, string> = {
  up: "bg-green-500",
  down: "bg-red-500",
  maintenance: "bg-amber-500",
  paused: "bg-zinc-400",
  unknown: "bg-zinc-400",
};

// Same rounding as Seer's own pages.
function formatUptime(u: number): string {
  const pct = u * 100;
  return pct === 100 ? "100%" : `${pct.toFixed(pct >= 99 ? 2 : 1)}%`;
}

// Until Seer serves JSON badges, dev shows this so the design can be worked on.
const DEV_PREVIEW: SeerBadge = {
  key: "preview",
  name: "preview",
  status: "up",
  uptime: 0.99984,
  checks: 1,
  range: RANGE,
};

function useSeerStatus({ host, endpoint }: StatusSource) {
  const [data, setData] = useState<SeerBadge | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(
      `https://${host}/badge/${encodeURIComponent(endpoint)}/json?range=${RANGE}`,
      { signal: ctrl.signal },
    )
      .then((r) => (r.ok ? (r.json() as Promise<SeerBadge>) : Promise.reject()))
      .then(setData)
      .catch(() => {
        if (!ctrl.signal.aborted && import.meta.env.DEV) setData(DEV_PREVIEW);
      });
    return () => ctrl.abort();
  }, [host, endpoint]);

  return data;
}

/**
 * Live status light and uptime from Seer. Renders nothing until the data
 * arrives, so a failed request leaves the card as it was.
 */
export default function StatusPill({
  source,
  className,
}: {
  source: StatusSource;
  className?: string;
}) {
  const data = useSeerStatus(source);
  if (!data) return null;

  const live = data.status === "up";
  return (
    <div
      className={cn(
        "pointer-events-none flex items-center gap-2 border border-border bg-background/80 px-2 py-1 text-xs text-foreground backdrop-blur-sm",
        className,
      )}
    >
      <span className="relative flex size-2" aria-hidden>
        {live && (
          <span
            className={cn(
              "absolute inline-flex size-full animate-ping rounded-full opacity-75 motion-reduce:hidden",
              DOT[data.status],
            )}
          />
        )}
        <span
          className={cn(
            "relative inline-flex size-2 rounded-full",
            DOT[data.status],
          )}
        />
      </span>
      <span className="sr-only">Status: {data.status}.</span>
      {data.checks > 0 ? (
        <span className="tabular-nums">
          {formatUptime(data.uptime)}{" "}
          <span className="text-muted-foreground">uptime ({data.range})</span>
        </span>
      ) : (
        <span className="capitalize">{data.status}</span>
      )}
    </div>
  );
}
