export function AdminCard({ children, className = "" }) {
  return <div className={`rounded-2xl border border-warmgrey-300/60 bg-white p-6 shadow-card ${className}`}>{children}</div>
}

export function Badge({ children, tone = "grey" }) {
  const tones = {
    grey: "bg-ivory-200 text-charcoal-700",
    green: "bg-green-100 text-green-800",
    red: "bg-red-100 text-red-800",
    gold: "bg-gold-500/20 text-maroon-950",
    maroon: "bg-maroon-800 text-white",
    blue: "bg-blue-100 text-blue-800",
  };
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${tones[tone]}`}>{children}</span>;
}

export function Spinner({ label = "Loading..." }) {
  return (
    <div className="flex items-center justify-center gap-3 py-16 text-charcoal-500">
      <div className="h-6 w-6 animate-spin rounded-full border-3 border-maroon-800 border-t-transparent" />
      {label}
    </div>
  );
}

export function EmptyState({ title, hint }) {
  return (
    <div className="rounded-2xl border border-dashed border-warmgrey-300 bg-white p-12 text-center">
      <p className="font-display text-lg font-semibold text-charcoal-900">{title}</p>
      {hint && <p className="mt-2 text-sm text-charcoal-500">{hint}</p>}
    </div>
  );
}

export function Field({ label, children, error }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-charcoal-500">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

export const inputCls =
  "w-full rounded-xl border border-warmgrey-300 bg-white px-4 py-2.5 text-sm text-charcoal-900 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500";

export function PrimaryButton({ children, ...props }) {
  return (
    <button
      {...props}
      className="inline-flex items-center justify-center gap-2 rounded-full bg-maroon-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-maroon-700 disabled:opacity-50"
    >
      {children}
    </button>
  );
}

export function GhostButton({ children, ...props }) {
  return (
    <button
      {...props}
      className="inline-flex items-center justify-center gap-2 rounded-full border border-maroon-800 px-4 py-2 text-sm font-semibold text-maroon-800 transition hover:bg-maroon-800 hover:text-white disabled:opacity-50"
    >
      {children}
    </button>
  );
}

export const statusTone = {
  available: "green",
  sold: "red",
  rented: "blue",
  upcoming: "gold",
};

export const enquiryTone = {
  new: "gold",
  contacted: "blue",
  completed: "green",
  closed: "grey",
};
