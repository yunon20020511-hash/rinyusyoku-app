"use client";

import { useEffect } from "react";
import { MenuItem, Stage } from "@/lib/types";
import { stageInfoMap } from "@/lib/stageInfo";
import NutritionBadge from "./NutritionBadge";

interface DetailModalProps {
  menu: MenuItem;
  stage: Stage;
  onClose: () => void;
}

const typeColors: Record<string, string> = {
  主菜: "bg-rose-100 text-rose-700",
  副菜: "bg-emerald-100 text-emerald-700",
  汁物: "bg-sky-100 text-sky-700",
  主食: "bg-amber-100 text-amber-700",
};

function StarRating({ score }: { score: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${i <= score ? "text-amber-400" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function DetailModal({ menu, stage, onClose }: DetailModalProps) {
  const stageInfo = stageInfoMap[stage];
  const typeColor = typeColors[menu.type] ?? "bg-gray-100 text-gray-700";

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      {/* オーバーレイ */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* モーダル本体 */}
      <div className="relative w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto scrollbar-hide">
        {/* ドラッグハンドル（モバイル） */}
        <div className="flex justify-center pt-3 pb-1 sm:hidden">
          <div className="w-10 h-1 bg-gray-200 rounded-full" />
        </div>

        {/* ヘッダー */}
        <div className={`${stageInfo.bgClass} px-5 pt-4 pb-5 sm:rounded-t-2xl`}>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${typeColor}`}>
                  {menu.type}
                </span>
                <span className="flex items-center gap-1 text-xs text-gray-500">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {menu.cookingTime}分
                </span>
              </div>
              <h2 className="text-xl font-bold text-gray-800">{menu.name}</h2>
              <p className={`text-sm mt-1 ${stageInfo.textClass} font-medium`}>
                {stageInfo.label}（{stageInfo.ageRange}）向け
              </p>
            </div>
            <button
              onClick={onClose}
              className="ml-3 p-2 hover:bg-black/5 rounded-xl transition-colors"
              aria-label="閉じる"
            >
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="px-5 py-5 space-y-5">
          {/* 使用食材 */}
          <section>
            <h3 className="text-sm font-bold text-gray-700 mb-2 flex items-center gap-1.5">
              <span className={`w-1 h-4 rounded-full ${stageInfo.accentClass}`} />
              使用食材
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {menu.ingredients.map((ing, i) => (
                <span
                  key={i}
                  className={`text-sm px-3 py-1 rounded-full font-medium ${stageInfo.badgeClass}`}
                >
                  {ing}
                </span>
              ))}
            </div>
          </section>

          {/* 調理手順 */}
          <section>
            <h3 className="text-sm font-bold text-gray-700 mb-2 flex items-center gap-1.5">
              <span className={`w-1 h-4 rounded-full ${stageInfo.accentClass}`} />
              調理手順
            </h3>
            <ol className="space-y-2.5">
              {menu.steps.map((step, i) => (
                <li key={i} className="flex gap-3 text-sm text-gray-700">
                  <span
                    className={`shrink-0 w-6 h-6 rounded-full ${stageInfo.accentClass} text-white flex items-center justify-center text-xs font-bold`}
                  >
                    {i + 1}
                  </span>
                  <span className="pt-0.5 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* 栄養評価 */}
          <section className="bg-gray-50 rounded-xl p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-1.5">
              <span className={`w-1 h-4 rounded-full ${stageInfo.accentClass}`} />
              栄養評価
            </h3>
            <div className="flex items-center gap-2 mb-3">
              <StarRating score={menu.nutrition.score} />
              <span className="text-sm text-gray-500">
                総合スコア {menu.nutrition.score}/5
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-3">
              <NutritionBadge label="鉄分" level={menu.nutrition.iron} />
              <NutritionBadge label="カルシウム" level={menu.nutrition.calcium} />
              <NutritionBadge label="タンパク質" level={menu.nutrition.protein} />
              <NutritionBadge label="ビタミン" level={menu.nutrition.vitamin} />
            </div>
            <p className="text-sm text-gray-600 bg-white rounded-lg px-3 py-2 border border-gray-100">
              {menu.nutrition.comment}
            </p>
          </section>

          {/* アレルギー注意 */}
          {menu.allergyNote && (
            <section>
              <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
                <svg className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <div>
                  <p className="text-sm font-bold text-amber-800 mb-0.5">アレルギー注意</p>
                  <p className="text-sm text-amber-700">{menu.allergyNote}</p>
                </div>
              </div>
            </section>
          )}
        </div>

        {/* フッター */}
        <div className="px-5 pb-6">
          <button
            onClick={onClose}
            className={`w-full py-3 rounded-xl font-bold ${stageInfo.accentClass} ${stageInfo.accentTextClass} hover:opacity-90 transition-opacity`}
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
}
