# TOMO LINK HP制作 HANDOFF

## プロジェクト情報

| 項目 | 内容 |
|------|------|
| 企業名 | TOMO LINK |
| 企業名（英語） | tomolink |
| 使用テンプレート | template-standard |
| 作成日 | 2026-02-15 |
| 制作方式 | カンプ版（デザインカンプから実装） |
| カンプフォルダ | C:\Users\tench\Downloads\TOMO LINK HPデザイン |
| GitHubリポジトリ | https://github.com/elfyakira/TOMOLINK |
| 特記事項 | ヒアリングシートなし。ほぼすべてプレースホルダー。 |

## カンプ版 厳守事項

1. **文言の捏造禁止**: カンプに見えない文言を勝手に作らない
2. **プレースホルダー維持**: 「aaaa」「たいとる」「入れる」等はそのまま実装
3. **デザイン忠実再現**: カンプの見た目を100%再現
4. **虚偽情報禁止**: 推測で情報を追加しない

## 企業基本情報（カンプから確認できるもの）

| 項目 | 内容 |
|------|------|
| 代表者 | 伊藤ともみ |
| 所在地 | 愛知県名古屋市（詳細要確認） |
| 事業内容 | コンサルティング事業、人生キャリアメンタルサポート等 |

## ブランドカラー

| 項目 | コード | 用途 |
|------|--------|------|
| メインカラー | #E86A33 | ヒーロー背景、アクセント |
| サブカラー | #F5A623 | グラデーション |
| アクセントカラー | #4A90A4 | リンク、一部見出し |
| テキスト（濃） | #333333 | 本文 |
| 背景色 | #F7F9FC | ページ背景 |
| フッター背景 | #3D4F5F | フッター |

## デザイン特徴

英語見出しの一部文字がオレンジアクセント:
```tsx
// 例: Mission
<h2>M<span className="text-primary">iss</span>ion</h2>
```

## ヘッダー仕様

| 項目 | PC | SP |
|------|----|----|
| ロゴ位置 | 左 | 左 |
| ナビ構成 | Mission, Company, Service, Blog, Career + Contactボタン | ハンバーガー |
| Contactボタン | オレンジ丸角 | オレンジ丸角 |

## フッター仕様

| 項目 | 内容 |
|------|------|
| 背景色 | #3D4F5F |
| レイアウト | CTAカード2枚（Career / Contact） |

## 参照ファイル

| ファイル | 用途 |
|---------|------|
| data/composition.md | カンプ分析結果（実装の詳細仕様） |
| data/hearing.json | ヒアリング抽出JSON（最小限） |
| data/site.json | サイトデータ（企業情報、サービス、ニュース等） |
| SEO_LLMO_GUIDE.md | SEO・LLMO実装ガイド（最終フェーズで使用） |

## 実装状況

| ページ | 状態 | ファイル | 備考 |
|--------|------|----------|------|
| TOP | 完了 | src/app/page.tsx | ヒーロー、Mission、What We Do、Services、Blog、Career セクション |
| Mission | 完了 | src/app/mission/page.tsx | 代表メッセージ、Our Mission、Our Vision（プレースホルダー） |
| Company | 完了 | src/app/company/page.tsx | 会社概要テーブル（ほぼプレースホルダー） |
| Services | 完了 | src/app/services/page.tsx | 4サービス一覧（プレースホルダー） |
| Blog | 完了 | src/app/blog/page.tsx | 記事一覧（プレースホルダー） |
| Career | 完了 | src/app/career/page.tsx | Value セクション（プレースホルダー） |
| Contact | 完了 | src/app/contact/page.tsx | フォーム（ボタン文言プレースホルダー「aaaaaa」） |
| Header | 完了 | src/components/Header.tsx | PC/SP対応、透過→白背景スクロール |
| Footer | 完了 | src/components/Footer.tsx | CTAカード2枚（Career/Contact） |

## ページURL構成

| ページ | URL |
|--------|-----|
| TOP | / |
| Mission | /mission |
| Company | /company |
| Services | /services |
| Blog | /blog |
| Career | /career |
| Contact | /contact |
| Privacy | /privacy |

## 開発コマンド

```bash
# 開発サーバー起動
npm run dev

# ビルド
npm run build

# 型チェック
npx tsc --noEmit
```

## 次にやること

1. **画像の差し替え**: プレースホルダー画像を実際の画像に差し替え
2. **テキストの差し替え**: クライアントから正式なテキストを受領後、プレースホルダーを置換
3. **SEO・LLMO対策**: 下記チェックリスト参照

### 最終フェーズ: SEO・LLMO対策（必須）

- [ ] robots.txt 作成
- [ ] sitemap.ts 作成
- [x] 全ページに metadata（title, description）設定
- [x] JSON-LD 構造化データ設置（layout.tsx）
- [x] 見出し構造の最適化（h1 > h2 > h3）
- [ ] 画像の alt 属性設定（実画像差し替え時）
- [x] 型チェック（npx tsc --noEmit）通過済み
- [x] ビルド（npm run build）通過済み

## 注意事項

- プレースホルダーテキスト（「aaaa」「たいとる」「入れる」等）は意図的にそのまま実装しています
- クライアントから正式なテキストを受領後に差し替えてください
- 画像は現在CSSで描画したプレースホルダー（丘と雲のイラスト風）を使用しています
