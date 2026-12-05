'use client';

export default function AuthProcessingIndicator({
  message,
}: {
  message: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mt-5 flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 px-4 py-4"
    >
      <span className="h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-emerald-700 border-t-transparent" />
      <p className="text-sm leading-6 text-slate-600">{message}</p>
    </div>
  );
}
