import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color?: "gold" | "blue" | "green" | "red" | "purple";
  trend?: { direction: "up" | "down" | "neutral"; text: string };
  meta?: string;
}

const colorMap = {
  gold: {
    bg: "bg-[#C9A96E]/10",
    icon: "text-[#C9A96E]",
    up: "bg-emerald-50 text-emerald-600",
    down: "bg-red-50 text-red-600",
    neutral: "bg-[#F2F1EE] text-[#8C8680]",
  },
  blue: {
    bg: "bg-blue-50",
    icon: "text-blue-500",
    up: "bg-emerald-50 text-emerald-600",
    down: "bg-red-50 text-red-600",
    neutral: "bg-[#F2F1EE] text-[#8C8680]",
  },
  green: {
    bg: "bg-emerald-50",
    icon: "text-emerald-500",
    up: "bg-emerald-50 text-emerald-600",
    down: "bg-red-50 text-red-600",
    neutral: "bg-[#F2F1EE] text-[#8C8680]",
  },
  red: {
    bg: "bg-red-50",
    icon: "text-red-500",
    up: "bg-emerald-50 text-emerald-600",
    down: "bg-red-50 text-red-600",
    neutral: "bg-[#F2F1EE] text-[#8C8680]",
  },
  purple: {
    bg: "bg-purple-50",
    icon: "text-purple-500",
    up: "bg-emerald-50 text-emerald-600",
    down: "bg-red-50 text-red-600",
    neutral: "bg-[#F2F1EE] text-[#8C8680]",
  },
};

export default function StatCard({
  title,
  value,
  icon: Icon,
  color = "gold",
  trend,
  meta,
}: StatCardProps) {
  const colors = colorMap[color];
  const trendBg = trend
    ? trend.direction === "up"
      ? colors.up
      : trend.direction === "down"
        ? colors.down
        : colors.neutral
    : "";

  return (
    <div className="bg-white rounded-xl border border-[#E8E4DC] p-5 hover:shadow-md transition-all duration-200 group">
      <div className="flex items-start justify-between mb-4">
        <div
          className={cn(
            "w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 duration-200",
            colors.bg
          )}
        >
          <Icon size={19} className={colors.icon} strokeWidth={1.6} />
        </div>
        {trend && (
          <span
            className={cn(
              "text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-0.5",
              trendBg
            )}
          >
            {trend.direction === "up" ? "↑" : trend.direction === "down" ? "↓" : "—"}
            {trend.text}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-[#1C1B18] leading-none tracking-tight">
        {typeof value === "number" ? value.toLocaleString("fr-FR") : value}
      </p>
      <p className="text-sm text-[#8C8680] mt-1.5 leading-snug">{title}</p>
      {meta && <p className="text-xs text-[#8C8680]/70 mt-1">{meta}</p>}
    </div>
  );
}
