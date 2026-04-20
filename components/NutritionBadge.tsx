"use client";

import { NutritionLevel } from "@/lib/types";

interface NutritionBadgeProps {
  label: string;
  level: NutritionLevel;
}

const levelConfig: Record<NutritionLevel, { bg: string; text: string; dot: string }> = {
  高: { bg: "bg-emerald-100", text: "text-emerald-700", dot: "bg-emerald-500" },
  中: { bg: "bg-amber-100", text: "text-amber-700", dot: "bg-amber-400" },
  低: { bg: "bg-gray-100", text: "text-gray-500", dot: "bg-gray-400" },
};

export default function NutritionBadge({ label, level }: NutritionBadgeProps) {
  const config = levelConfig[level];
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${config.bg} ${config.text}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      {label}
      <span className="font-bold">{level}</span>
    </span>
  );
}
