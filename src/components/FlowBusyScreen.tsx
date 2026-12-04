export function FlowBusyScreen({ label }: { label: string }) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--background)]/85"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="flex flex-col items-center gap-5 px-6">
        <span className="busy-dots font-mono text-4xl font-medium tracking-[0.45em] text-[var(--foreground)]">
          ···
        </span>
        <p className="font-mono text-[0.75rem] text-[var(--muted-foreground)]">
          {label}
        </p>
      </div>
    </div>
  );
}
