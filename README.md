# 離乳食メニュー提案ツール

育児中の親向けに、手持ちの食材からGroq AIが10分以内で作れる離乳食メニューを5通り提案するWebアプリです。

## セットアップ

### 1. 依存パッケージのインストール

```bash
npm install
```

### 2. Groq APIキーの取得（無料）

1. [console.groq.com](https://console.groq.com) にアクセス
2. アカウントを作成してログイン
3. 「API Keys」から新しいキーを発行

### 3. 環境変数の設定

`.env.local.example` をコピーして `.env.local` を作成し、APIキーを設定：

```bash
cp .env.local.example .env.local
```

`.env.local` を編集：

```
GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### 4. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

## 機能

- **食材タグ入力** — Enterまたはカンマで食材を追加、×で削除
- **離乳食ステージ選択** — ごっくん期/もぐもぐ期/かみかみ期/ぱくぱく期
- **AI提案** — Groq API（llama-3.3-70b-versatile）が5通りのメニューを生成
- **栄養評価** — 鉄分・カルシウム・タンパク質・ビタミンをバッジ表示
- **詳細モーダル** — 調理手順・栄養詳細・アレルギー注意を確認
- **スケルトンローディング** — 生成中のアニメーション
- **再提案** — 同じ食材で別パターンを生成
- **スマホ対応** — レスポンシブデザイン

## 技術スタック

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Groq SDK

## 注意事項

AIによる提案です。食材の安全性・アレルギーは必ず保護者がご確認ください。
