export default function StatCard({ label, value, sub, tone = "default" }) {
  const toneClasses =
    tone === "primary"
      ? "bg-primary text-white"
      : "bg-surface text-ink border border-line";

  return (
    <div className={`tag-card p-5 pl-7 ${toneClasses} shadow-soft`}>
      <p
        className={`text-xs font-medium tracking-wide mb-2 ${
          tone === "primary" ? "text-white/70" : "text-muted"
        }`}
      >
        {label.toUpperCase()}
      </p>
      <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums">
        {value}
      </p>
      {sub && (
        <p
          className={`text-xs mt-2 ${
            tone === "primary" ? "text-white/70" : "text-muted"
          }`}
        >
          {sub}
        </p>
      )}
    </div>
  );
}
