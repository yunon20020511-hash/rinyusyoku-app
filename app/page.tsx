"use client";

import { useState } from "react";
import { MenuItem, Stage } from "@/lib/types";
import IngredientInput from "@/components/IngredientInput";
import MenuCard from "@/components/MenuCard";
import DetailModal from "@/components/DetailModal";
import SkeletonCard from "@/components/SkeletonCard";
import { stageInfoMap } from "@/lib/stageInfo";

export default function Home() {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [stage, setStage] = useState<Stage>("ごっくん期");
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState<MenuItem | null>(null);
  const [error, setError] = useState<string | null>(null);

  const stageInfo = stageInfoMap[stage];

  const fetchMenus = async () => {
    if (ingredients.length === 0) return;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredients, stage }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "メニューの取得に失敗しました");
      }

      setMenus(data.menus);
    } catch (e) {
      setError(e instanceof Error ? e.message : "エラーが発生しました");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50">
      {/* ヘッダー */}
      <header className={`${stageInfo.bgClass} border-b ${stageInfo.borderClass} transition-colors duration-300`}>
        <div className="max-w-2xl mx-auto px-4 py-5">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-2xl ${stageInfo.accentClass} flex items-center justify-center shadow-sm`}>
              <span className="text-xl">🍼</span>
            </div>
            <div>
              <h1 className="text-lg font-black text-gray-800 leading-tight">
                離乳食メニュー提案
              </h1>
              <p className="text-xs text-gray-500">
                食材を入れるだけでAIがメニューを提案
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* 食材入力 */}
        <IngredientInput
          ingredients={ingredients}
          stage={stage}
          onIngredientsChange={setIngredients}
          onStageChange={setStage}
          onSubmit={fetchMenus}
          onRegenerate={fetchMenus}
          loading={loading}
          hasResults={menus.length > 0}
        />

        {/* エラー */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-start gap-2">
            <svg className="w-5 h-5 text-red-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {/* ローディング：スケルトン */}
        {loading && (
          <div>
            <p className={`text-sm font-semibold ${stageInfo.textClass} mb-3 flex items-center gap-2`}>
              <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              AIがメニューを考えています…
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[...Array(5)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          </div>
        )}

        {/* 提案結果 */}
        {!loading && menus.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-gray-700">
                提案メニュー
                <span className={`ml-1.5 text-sm font-bold ${stageInfo.textClass}`}>
                  {menus.length}件
                </span>
              </h2>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${stageInfo.badgeClass}`}>
                {stage}向け
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {menus.map((menu, i) => (
                <MenuCard
                  key={i}
                  menu={menu}
                  stage={stage}
                  onClick={() => setSelectedMenu(menu)}
                />
              ))}
            </div>
            <p className="text-xs text-gray-400 text-center mt-4">
              ※ AIによる提案です。食材の安全性・アレルギーは必ずご確認ください
            </p>
          </div>
        )}

        {/* 初期状態の案内 */}
        {!loading && menus.length === 0 && !error && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🥕</div>
            <p className="text-gray-500 text-sm leading-relaxed">
              食材を入力して<br />
              <span className="font-bold text-gray-700">「メニューを提案する」</span>
              を押してください
            </p>
            <div className={`mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium ${stageInfo.badgeClass}`}>
              <span className={`w-2 h-2 rounded-full ${stageInfo.dotClass}`} />
              現在のステージ：{stage}（{stageInfo.ageRange}）
            </div>
          </div>
        )}
      </div>

      {/* 詳細モーダル */}
      {selectedMenu && (
        <DetailModal
          menu={selectedMenu}
          stage={stage}
          onClose={() => setSelectedMenu(null)}
        />
      )}
    </main>
  );
}
