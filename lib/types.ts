export type NutritionLevel = "高" | "中" | "低";

export type MenuType = "主菜" | "副菜" | "汁物" | "主食";

export type Stage = "ごっくん期" | "もぐもぐ期" | "かみかみ期" | "ぱくぱく期";

export interface Nutrition {
  score: number;
  iron: NutritionLevel;
  calcium: NutritionLevel;
  protein: NutritionLevel;
  vitamin: NutritionLevel;
  comment: string;
}

export interface MenuItem {
  name: string;
  type: MenuType;
  cookingTime: number;
  ingredients: string[];
  steps: string[];
  nutrition: Nutrition;
  allergyNote?: string;
}
