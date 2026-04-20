"use client";

import { useState, KeyboardEvent } from "react";
import { Stage } from "@/lib/types";
import { stageInfoMap, stages } from "@/lib/stageInfo";

interface IngredientInputProps {
  ingredients: string[];
  stage: Stage;
  onIngredientsChange: (ingredients: string[]) => void;
  onStageChange: (stage: Stage) => void;
  onSubmit: () => void;
  onRegenerate: () => void;
  loading: boolean;
  hasResults: boolean;
}

export default function IngredientInput({
  ingredients,
  stage,
  onIngredientsChange,
  onStageChange,
  onSubmit,
  onRegenerate,
  loading,
  hasResults,
}: IngredientInputProps) {
  const [inputValue, setInputValue] = useState("");
  const stageInfo = stageInfoMap[stage];

  const addIngredient = (value: string) => {
    const trimmed = value.trim().replace(/,|、/g, "");
    if (trimmed && !ingredients.includes(trimmed)) {
      onIngredientsChange([...ingredients, trimmed]);
    }
    setInputValue("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === "," || e.key === "、") {
      e.preventDefault();
      addIngredient(inputValue);
    } else if (e.key === "Backspace" && inputValue === "" && ingredients.length > 0) {
      onIngredientsChange(ingredients.slice(0, -1));
    }
  };

  const handleInputChange = (value: string) => {
    if (value.includes(",") || value.includes("、")) {
      const parts = value.split(/,|、/);
      parts.slice(0, -1).forEach((p) => addIngredient(p));
      setInputValue(parts[parts.length - 1]);
    } else {
      setInputValue(value);
    }
  };

  const removeIngredient = (index: number) => {
    onIngredientsChange(ingredients.filter((_, i) => i !== index));
  };

  return (
    <div className={`rounded-2xl border-2 ${stageInfo.borderClass} ${stageInfo.bgClass} p-5 transition-colors duration-300`}>
      {/* ステージ選択 */}
      <div className="mb-5">
        <p className="text-sm font-semibold text-gray-600 mb-2">離乳食ステージを選択</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {stages.map((s) => {
            const info = stageInfoMap[s];
            const isSelected = stage === s;
            return (
              <button
                key={s}
                onClick={() => onStageChange(s)}
                className={`rounded-xl px-3 py-2 text-sm font-medium transition-all duration-200 border-2 ${
                  isSelected
                    ? `${info.accentClass} ${info.accentTextClass} border-transparent shadow-md scale-[1.02]`
                    : `bg-white ${info.textClass} ${info.borderClass} hover:scale-[1.01]`
                }`}
              >
                <div className="font-bold">{s}</div>
                <div className={`text-xs mt-0.5 ${isSelected ? "opacity-70" : "text-gray-400"}`}>
                  {info.ageRange}
                </div>
              </button>
            );
          })}
        </div>
        <p className="text-xs text-gray-400 mt-2">{stageInfo.description}</p>
      </div>

      {/* 食材入力 */}
      <div className="mb-4">
        <p className="text-sm font-semibold text-gray-600 mb-2">
          手持ちの食材を入力
          <span className="font-normal text-gray-400 ml-1">（Enterまたはカンマで追加）</span>
        </p>
        <div
          className="min-h-[52px] bg-white rounded-xl border-2 border-gray-200 px-3 py-2 flex flex-wrap gap-1.5 items-center cursor-text focus-within:border-gray-400 transition-colors"
          onClick={() => document.getElementById("ingredient-input")?.focus()}
        >
          {ingredients.map((ing, i) => (
            <span
              key={i}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-sm font-medium ${stageInfo.badgeClass}`}
            >
              {ing}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeIngredient(i);
                }}
                className="hover:opacity-70 transition-opacity ml-0.5"
                aria-label={`${ing}を削除`}
              >
                ×
              </button>
            </span>
          ))}
          <input
            id="ingredient-input"
            type="text"
            value={inputValue}
            onChange={(e) => handleInputChange(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={() => inputValue.trim() && addIngredient(inputValue)}
            placeholder={ingredients.length === 0 ? "例: にんじん、豆腐、ほうれん草" : ""}
            className="flex-1 min-w-[120px] outline-none text-sm text-gray-700 bg-transparent placeholder-gray-300"
          />
        </div>
      </div>

      {/* ボタン */}
      <div className="flex gap-2">
        <button
          onClick={onSubmit}
          disabled={loading || ingredients.length === 0}
          className={`flex-1 py-3 rounded-xl font-bold transition-all duration-200 ${
            ingredients.length === 0
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : loading
              ? `${stageInfo.accentClass} ${stageInfo.accentTextClass} opacity-80 cursor-not-allowed`
              : `${stageInfo.accentClass} ${stageInfo.accentTextClass} hover:opacity-90 hover:shadow-md active:scale-[0.98]`
          }`}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              AIが考えています…
            </span>
          ) : (
            "メニューを提案する"
          )}
        </button>
        {hasResults && !loading && (
          <button
            onClick={onRegenerate}
            className={`px-4 py-3 rounded-xl font-bold border-2 ${stageInfo.borderClass} ${stageInfo.textClass} bg-white hover:opacity-80 transition-all duration-200 active:scale-[0.98] text-sm`}
            title="同じ食材で別パターンを生成"
          >
            再提案
          </button>
        )}
      </div>
    </div>
  );
}
