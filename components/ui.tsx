export const buttonClass =
  "kit-press inline-flex min-h-12 items-center justify-center rounded-full bg-teal px-5 text-base font-semibold text-white hover:bg-teal-deep disabled:cursor-not-allowed disabled:opacity-50";

export const quietClass =
  "kit-press inline-flex min-h-12 items-center justify-center rounded-full bg-foam px-5 text-base font-medium text-ink disabled:cursor-not-allowed disabled:opacity-50";

export const panelClass = "kit-card rounded-3xl p-5";

export const fieldClass =
  "min-h-12 w-full rounded-2xl bg-paper px-3 py-2 text-base outline-none ring-1 ring-line focus:ring-2 focus:ring-teal/40";

export function ProgressBar({ value, label }: { value: number; label: string }) {
  const width = Math.max(0, Math.min(100, value));
  return (
    <div>
      <p className="mb-1 text-xs text-muted">{label}</p>
      <div role="progressbar" aria-label={label} aria-valuenow={width} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded-full bg-foam">
        <div className="h-full rounded-full bg-teal transition-[width] duration-300" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}
