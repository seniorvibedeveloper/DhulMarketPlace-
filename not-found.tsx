import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <span className="stamp-badge">404</span>
      <h1 className="mt-4 font-display text-3xl font-semibold">This plot isn&apos;t on the map</h1>
      <p className="mt-2 text-sm text-charcoal-900/60 dark:text-sand-100/60">
        The page you&apos;re looking for doesn&apos;t exist or may have been removed.
      </p>
      <Link href="/" className="btn-primary mt-6">Back to home</Link>
    </div>
  );
}
