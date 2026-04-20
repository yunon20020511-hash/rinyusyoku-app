"use client";

import { MenuItem, Stage } from "@/lib/types";
import { stageInfoMap } from "@/lib/stageInfo";
import NutritionBadge from "./NutritionBadge";

interface MenuCardProps {
  menu: MenuItem;
  stage: Stage;
  onClick: () => void;
}

const typeColors: Record<string, string> = {
  主菜: "bg-rose-100 text-rose-700",
  副菜: "bg-emerald-100 text-emerald-700",
  汁物: "bg-sky-100 text-sky-700",
  主食: "bg-amber-100 text-amber-700",
};

function StarRating({ score }: { score: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i <= score ? "text-amber-400" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function MenuCard({ menu, stage, onClick }: MenuCardProps) {
  const stageInfo = stageInfoMap[stage];
  const typeColor = typeColors[menu.type] ?? "bg-gray-100 text-gray-700";

  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:border-gray-200 hover:-translate-y-0.5 transition-all duration-200 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300"
    >
      {/* ヘッダー */}
      <div className="flex items-center justify-between mb-2">
        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${typeColor}`}>
          {menu.type}
        </span>
        <span className="flex items-center gap-1 text-xs text-gray-400">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {menu.cookingTime}分
        </span>
      </div>

      {/* メニュー名 */}
      <h3 className="font-bold text-gray-800 text-base mb-3 leading-tight">{menu.name}</h3>

      {/* 使用食材 */}
      <div className="flex flex-wrap gap-1 mb-3">
        {menu.ingredients.slice(0, 4).map((ing, i) => (
          <span
            key={i}
            className={`text-xs px-2 py-0.5 rounded-full ${stageInfo.badgeClass}`}
          >
            {ing}
          </span>
        ))}
        {menu.ingredients.length > 4 && (
          <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
            +{menu.ingredients.length - 4}
          </span>
        )}
      </div>

      {/* 栄養情報 */}
      <div className="border-t border-gray-100 pt-3">
        <div className="flex flex-wrap gap-1 mb-2">
          <NutritionBadge label="鉄" level={menu.nutrition.iron} />
          <NutritionBadge label="Ca" level={menu.nutrition.calcium} />
          <NutritionBadge label="タンパク" level={menu.nutrition.protein} />
          <NutritionBadge label="ビタミン" level={menu.nutrition.vitamin} />
        </div>
        <div className="flex items-center gap-1.5">
          <StarRating score={menu.nutrition.score} />
          <span className="text-xs text-gray-400">栄養スコア</span>
        </div>
      </div>

      {/* アレルギー注意 */}
      {menu.allergyNote && (
        <div className="mt-2 flex items-start gap-1.5 text-xs text-amber-700 bg-amber-50 rounded-lg px-2.5 py-1.5">
          <svg className="w-3.5 h-3.5 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span className="line-clamp-1">{menu.allergyNote}</span>
        </div>
      )}

      {/* 詳細ヒント */}
      <p className={`text-xs font-medium mt-3 ${stageInfo.textClass} text-right`}>
        タップして詳細を見る →
      </p>
    </button>
  );
}
