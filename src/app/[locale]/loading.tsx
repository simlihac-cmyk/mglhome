export default function Loading() {
  return (
    <div className="site-container section-space">
      <div className="animate-pulse space-y-6">
        <div className="h-4 w-32 rounded-full bg-[color:var(--color-crimson-soft)]" />
        <div className="h-14 w-full max-w-3xl rounded-3xl bg-white" />
        <div className="h-6 w-full max-w-2xl rounded-full bg-[color:var(--color-surface-soft)]" />
        <div className="grid gap-6 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="surface-card h-56 rounded-[2rem]" />
          ))}
        </div>
      </div>
    </div>
  );
}

