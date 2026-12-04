export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-full w-full max-w-md flex-col justify-center gap-3 px-6 py-16">
      <p className="font-mono text-[0.75rem] tracking-[0.2em] text-[var(--muted-foreground)]">
        Noirly Flow
      </p>
      <h1 className="mt-2 font-display text-5xl font-medium tracking-tight">
        Not found
      </h1>
      <p className="text-sm text-[var(--muted-foreground)]">
        That page or workspace does not exist, or you do not have access.
      </p>
    </main>
  );
}
