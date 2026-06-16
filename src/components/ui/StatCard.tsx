import { LucideIcon, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "../../lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "stable";
  trendValue?: string;
  color?: "primary" | "success" | "warning" | "info";
}

const colorClasses = {
  primary: "from-sauce-500 to-sauce-700",
  success: "from-green-500 to-green-700",
  warning: "from-amber-500 to-amber-700",
  info: "from-blue-500 to-blue-700",
};

const iconBgColors = {
  primary: "bg-sauce-100 text-sauce-600",
  success: "bg-green-100 text-green-600",
  warning: "bg-amber-100 text-amber-600",
  info: "bg-blue-100 text-blue-600",
};

export default function StatCard({
  title,
  value,
  unit,
  icon: Icon,
  trend,
  trendValue,
  color = "primary",
}: StatCardProps) {
  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;
  const trendColor =
    trend === "up"
      ? "text-green-600"
      : trend === "down"
      ? "text-red-600"
      : "text-sauce-400";

  return (
    <div className="card group">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-sauce-500 mb-1">{title}</p>
          <div className="flex items-baseline gap-1">
            <span className="stat-number font-serif">{value}</span>
            {unit && <span className="text-sm text-sauce-500">{unit}</span>}
          </div>
          {trend && trendValue && (
            <div className={cn("flex items-center gap-1 mt-2 text-xs", trendColor)}>
              <TrendIcon className="w-3.5 h-3.5" />
              <span>{trendValue}</span>
            </div>
          )}
        </div>
        <div
          className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110",
            iconBgColors[color]
          )}
        >
          <Icon className="w-6 h-6" />
        </div>
      </div>
      <div className="mt-4 h-1 bg-cream-100 rounded-full overflow-hidden">
        <div
          className={cn(
            "h-full bg-gradient-to-r rounded-full transition-all duration-500",
            colorClasses[color]
          )}
          style={{ width: "60%" }}
        />
      </div>
    </div>
  );
}
