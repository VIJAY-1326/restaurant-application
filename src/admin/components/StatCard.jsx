import { motion } from "framer-motion";
import { TrendingDown, TrendingUp } from "lucide-react";

const TONE_CLASSES = {
  primary: "border border-[#d4af63]/30 bg-[#d4af63]/12 text-[#d4af63]",
  accent: "border border-[#e5c985]/30 bg-[#e5c985]/12 text-[#e5c985]",
  success: "border border-emerald-500/25 bg-emerald-500/10 text-emerald-400",
  warning: "border border-amber-500/25 bg-amber-500/10 text-amber-400",
  info: "border border-sky-500/25 bg-sky-500/10 text-sky-400",
  secondary: "border border-[#d4af63]/25 bg-[#d4af63]/10 text-[#d4af63]",
};

function StatCard({
  title,
  value,
  change = "+0%",
  comparison = "vs last month",
  trend = "up",
  icon: Icon,
  tone = "primary",
}) {
  const isPositive = trend === "up";
  const iconTone = TONE_CLASSES[tone] || TONE_CLASSES.primary;

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.22 }}
      className="group relative overflow-hidden rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5 transition-colors hover:border-[#d4af63]/35"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d4af63]/25 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--admin-text-muted)]">
            {title}
          </p>
          <p className="admin-serif mt-2.5 text-2xl font-medium tracking-tight text-[var(--admin-text)] sm:text-3xl">
            {value}
          </p>
        </div>

        {Icon && (
          <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconTone}`}>
            <Icon size={19} />
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-[var(--admin-border)] pt-3 text-xs">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
            isPositive
              ? "bg-emerald-500/12 text-emerald-500 dark:text-emerald-400"
              : "bg-rose-500/12 text-rose-500 dark:text-rose-400"
          }`}
        >
          {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {change}
        </span>
        <span className="text-[var(--admin-text-muted)]">{comparison}</span>
      </div>
    </motion.div>
  );
}

export default StatCard;
