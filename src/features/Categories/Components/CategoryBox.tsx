import React, { useMemo } from "react";
import type { CategoryResponse } from "@/types/api";
import { getIconComponent } from "@/lib/utils";

type Props = {
  category: CategoryResponse;
  onClick?: (category: CategoryResponse) => void;
  className?: string;
  compact?: boolean;
};

const colorMap = {
  EXPENSE: {
    bg: "bg-red-100",
    border: "border-red-400",
    text: "text-red-800",
    icon: "text-red-600",
  },
  INCOME: {
    bg: "bg-green-100",
    border: "border-green-400",
    text: "text-green-800",
    icon: "text-green-600",
  },
  DEFAULT: {
    bg: "bg-zinc-100",
    border: "border-zinc-300",
    text: "text-zinc-800",
    icon: "text-zinc-700",
  },
};

const CategoryBox: React.FC<Props> = ({ category, onClick, className = "", compact = false }) => {
  const { name = "Unknown", type = "DEFAULT", icon } = category ?? {};

  const IconComponent = useMemo(() => getIconComponent(icon as string), [icon]);

  const colors = (type === "EXPENSE" ? colorMap.EXPENSE : type === "INCOME" ? colorMap.INCOME : colorMap.DEFAULT);

  return (
    <button
      type="button"
      onClick={() => onClick?.(category)}
      aria-label={`Category: ${name}`}
      className={`w-full text-left flex items-center gap-3 p-3 cursor-pointer rounded-xl shadow-sm border transition-all duration-150 hover:shadow-lg transform hover:-translate-y-1 focus:outline-none ${colors.bg} ${colors.border} ${className}`}
    >
      <div className={`p-2 rounded-full flex items-center justify-center ${colors.bg}`}>
        <IconComponent className={`size-7 ${colors.icon}`} aria-hidden="true" />
      </div>

      <div className={`truncate ${compact ? "text-sm" : "text-base"}`}>
        <div className={`font-medium ${colors.text} truncate`}>{name}</div>
        {!compact && <div className="text-xs text-zinc-500 truncate">{String(type)}</div>}
      </div>
    </button>
  );
};

export default React.memo(CategoryBox);