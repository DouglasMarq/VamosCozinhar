export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 animate-pulse">
      <div className="h-9 w-64 rounded bg-neutral-200 dark:bg-neutral-800 mb-2" />
      <div className="h-4 w-80 rounded bg-neutral-200 dark:bg-neutral-800 mb-8" />
      {[0, 1, 2].map(i => (
        <section key={i} className="mb-10">
          <div className="h-6 w-44 rounded bg-neutral-200 dark:bg-neutral-800 mb-4" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[0, 1, 2, 3].map(j => (
              <div
                key={j}
                className="rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800"
              >
                <div className="aspect-[4/3] bg-neutral-200 dark:bg-neutral-800" />
                <div className="p-4 space-y-2">
                  <div className="h-4 w-3/4 rounded bg-neutral-200 dark:bg-neutral-800" />
                  <div className="h-3 w-full rounded bg-neutral-200 dark:bg-neutral-800" />
                  <div className="h-3 w-5/6 rounded bg-neutral-200 dark:bg-neutral-800" />
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
