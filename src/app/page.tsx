export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-8 px-6 py-16">
        <div className="space-y-2">
          <p className="text-sm font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Sport classes
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Reservation app
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
            Multi-tenant scheduling, 12-slot classes, weekly quotas, and admin
            agenda — built so the HTTP layer can move to a dedicated API later.
          </p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 text-sm dark:border-zinc-800 dark:bg-zinc-900">
          <p className="font-medium text-zinc-800 dark:text-zinc-100">
            Next step
          </p>
          <p className="mt-1 text-zinc-600 dark:text-zinc-400">
            Copy{" "}
            <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
              .env.example
            </code>{" "}
            to{" "}
            <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
              .env
            </code>
            , run{" "}
            <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
              npm run db:migrate
            </code>
            , then add auth and reservation flows in{" "}
            <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
              src/domain
            </code>
            .
          </p>
        </div>
      </main>
    </div>
  );
}
