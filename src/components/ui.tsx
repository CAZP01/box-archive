import { ReactNode } from "react";
import type { Status } from "@/lib/mock";

export function Card({
  children,
  className = "",
  interactive = false,
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div
      className={`rounded-lg border border-pril bg-white p-5 transition-all duration-200 ease-out ${
        interactive
          ? "hover:-translate-y-0.5 hover:border-pri/35 hover:shadow-[0_8px_24px_-8px_rgba(15,74,44,0.12)]"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

const tone = {
  neu: "bg-neu text-white",
  warn: "bg-warn text-white",
  info: "bg-info text-white",
  ok: "bg-ok text-white",
  bad: "bg-bad text-white",
  soft: "bg-pril text-prid",
};

export function Badge({
  t,
  children,
  className = "",
}: {
  t: keyof typeof tone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold leading-5 ${tone[t]} ${className}`}
    >
      {children}
    </span>
  );
}

const st = {
  Available: ["ok", "Tersedia"],
  Processing: ["info", "Diproses"],
  Failed: ["bad", "Gagal diproses"],
} as const;

export function StatusBadge({ s }: { s: Status }) {
  return <Badge t={st[s][0]}>{st[s][1]}</Badge>;
}

export function Stat({
  label,
  value,
  hint,
  icon,
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon?: ReactNode;
}) {
  return (
    <Card interactive className="flex items-start justify-between gap-3">
      <div>
        <p className="text-xs font-medium text-mute">{label}</p>
        <p className="mt-1.5 text-[28px] font-bold leading-none tracking-tight text-prid">
          {value}
        </p>
        {hint && <p className="mt-2 text-xs text-mute">{hint}</p>}
      </div>
      {icon && (
        <div
          className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-pril text-pri"
          aria-hidden="true"
        >
          {icon}
        </div>
      )}
    </Card>
  );
}

export function Head({
  title,
  lead,
  action,
}: {
  title: string;
  lead?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-[28px] font-bold leading-tight tracking-tight text-ink md:text-[32px]">
          {title}
        </h1>
        {lead && <p className="mt-1 text-[15px] text-mute">{lead}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
  icon,
}: {
  title: string;
  description: string;
  action?: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-pri/25 bg-white px-6 py-10 text-center">
      {icon && (
        <div
          className="mb-3 grid h-11 w-11 place-items-center rounded-full bg-pril text-pri"
          aria-hidden="true"
        >
          {icon}
        </div>
      )}
      <h2 className="text-[18px] font-semibold text-ink">{title}</h2>
      <p className="mt-1 max-w-md text-[13px] text-mute">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-bad/25 bg-bad/5 px-4 py-3 text-[13px] text-bad"
    >
      <p className="font-medium">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="min-h-[36px] rounded-md bg-bad px-3 py-1.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-bad/90"
        >
          Coba lagi
        </button>
      )}
    </div>
  );
}

export function SkeletonRow({ cols = 4 }: { cols?: number }) {
  return (
    <div className="flex animate-pulse items-center gap-4 py-3">
      {Array.from({ length: cols }).map((_, idx) => (
        <div key={idx} className="h-4 flex-1 rounded bg-pril/70" />
      ))}
    </div>
  );
}

export const btn =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-pri px-4 py-2 text-[13px] font-semibold text-white transition-all duration-150 ease-out hover:bg-prid active:scale-[0.98] disabled:opacity-50 disabled:active:scale-100";

export const btnSecondary =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-pri/25 bg-pril px-4 py-2 text-[13px] font-semibold text-prid transition-all duration-150 ease-out hover:border-pri/45 hover:bg-pri/15 active:scale-[0.98] disabled:opacity-50";

export const btnGhost =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md px-3 py-2 text-[13px] font-semibold text-pri transition-colors duration-150 hover:bg-pril active:scale-[0.98]";
