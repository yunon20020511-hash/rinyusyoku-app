import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

export async function POST(request: NextRequest) {
  try {
    const { ingredients, stage } = await request.json();

    if (!ingredients || ingredients.length === 0) {
      return NextResponse.json(
        { error: "食材を入力してください" },
        { status: 400 }
      );
    }

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { error: "GROQ_API_KEY が設定されていません" },
        { status: 500 }
      );
    }

    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `あなたは離乳食の専門家です。必ずJSON形式のみで回答してください。
ステージに合わせた硬さ・大きさ・調理法を守り、10分以内で作れるメニューを提案してください。
アレルギー食材（卵・乳・小麦・そば・ピーナッツ）は必ずallergyNoteに注意を記載してください。
レスポンスは { "menus": [...] } の形式で、必ず5つのメニューを含めてください。
各メニューのフォーマット:
{
  "name": "メニュー名",
  "type": "主菜 or 副菜 or 汁物 or 主食",
  "cookingTime": 調理時間（分・数値）,
  "ingredients": ["使用食材1", "使用食材2"],
  "steps": ["手順1", "手順2", "手順3"],
  "nutrition": {
    "score": 総合評価（1〜5の整数）,
    "iron": "高 or 中 or 低",
    "calcium": "高 or 中 or 低",
    "protein": "高 or 中 or 低",
    "vitamin": "高 or 中 or 低",
    "comment": "栄養コメント（1文）"
  },
  "allergyNote": "アレルギー注意事項（なければ空文字）"
}`,
        },
        {
          role: "user",
          content: `離乳食ステージ：${stage}\n手持ち食材：${ingredients.join("、")}\n\n上記の条件で5通りのメニューをJSON形式で提案してください。`,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.8,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      return NextResponse.json(
        { error: "AIからの応答が空でした" },
        { status: 500 }
      );
    }

    const parsed = JSON.parse(content);
    const menus = parsed.menus || parsed;

    return NextResponse.json({ menus });
  } catch (error) {
    console.error("API error:", error);
    const message =
      error instanceof Error ? error.message : "不明なエラーが発生しました";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
