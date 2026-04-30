interface StatusBadgeProps {
  tone: "success" | "warning" | "danger";
  label: string;
}

const toneClasses = {
  success: "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30",
  warning: "bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30",
  danger: "bg-red-500/15 text-red-300 ring-1 ring-red-500/30",
};

export function StatusBadge({ tone, label }: StatusBadgeProps) {
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${toneClasses[tone]}`}>
      {label}
    </span>
  );
}
