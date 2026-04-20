import { Stage } from "./types";

export interface StageInfo {
  label: Stage;
  ageRange: string;
  description: string;
  colorKey: string;
  bgClass: string;
  borderClass: string;
  badgeClass: string;
  textClass: string;
  accentClass: string;
  accentTextClass: string;
  dotClass: string;
}

export const stageInfoMap: Record<Stage, StageInfo> = {
  ごっくん期: {
    label: "ごっくん期",
    ageRange: "生後5〜6ヶ月",
    description: "なめらかにすりつぶした状態。飲み込む練習をする時期。",
    colorKey: "gokkunki",
    bgClass: "bg-gokkunki-50",
    borderClass: "border-gokkunki-200",
    badgeClass: "bg-gokkunki-100 text-yellow-700",
    textClass: "text-yellow-700",
    accentClass: "bg-gokkunki-400",
    accentTextClass: "text-yellow-900",
    dotClass: "bg-gokkunki-400",
  },
  もぐもぐ期: {
    label: "もぐもぐ期",
    ageRange: "生後7〜8ヶ月",
    description: "舌でつぶせる柔らかさ。もぐもぐと口を動かす練習をする時期。",
    colorKey: "mogumogu",
    bgClass: "bg-mogumogu-50",
    borderClass: "border-mogumogu-200",
    badgeClass: "bg-mogumogu-100 text-green-700",
    textClass: "text-green-700",
    accentClass: "bg-mogumogu-400",
    accentTextClass: "text-green-900",
    dotClass: "bg-mogumogu-400",
  },
  かみかみ期: {
    label: "かみかみ期",
    ageRange: "生後9〜11ヶ月",
    description: "歯ぐきでつぶせる硬さ。かみかみする練習をする時期。",
    colorKey: "kamikamiki",
    bgClass: "bg-kamikamiki-50",
    borderClass: "border-kamikamiki-200",
    badgeClass: "bg-kamikamiki-100 text-orange-700",
    textClass: "text-orange-700",
    accentClass: "bg-kamikamiki-400",
    accentTextClass: "text-orange-900",
    dotClass: "bg-kamikamiki-400",
  },
  ぱくぱく期: {
    label: "ぱくぱく期",
    ageRange: "生後12〜18ヶ月",
    description: "歯ぐきで噛める硬さ。大人の食事に近づいていく時期。",
    colorKey: "pakupakuki",
    bgClass: "bg-pakupakuki-50",
    borderClass: "border-pakupakuki-200",
    badgeClass: "bg-pakupakuki-100 text-rose-700",
    textClass: "text-rose-700",
    accentClass: "bg-pakupakuki-400",
    accentTextClass: "text-rose-900",
    dotClass: "bg-pakupakuki-400",
  },
};

export const stages: Stage[] = ["ごっくん期", "もぐもぐ期", "かみかみ期", "ぱくぱく期"];
