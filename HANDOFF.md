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
| docs/COMP_DIFF_REPORT.md | カンプ差分レポート（2026-02-15作成） |

## 実装状況

| ページ | 状態 | ファイル | 備考 |
|--------|------|----------|------|
| TOP | 完了 | src/app/page.tsx | ヒーロー、Mission、What We Do、Services、Blog、Career セクション |
| Mission | 完了 | src/app/mission/page.tsx | 代表メッセージ、Our Mission、Our Vision（プレースホルダー） |
| Company | 完了 | src/app/company/page.tsx | 会社概要テーブル（ほぼプレースホルダー） |
| Services | 完了 | src/app/services/page.tsx | 4サービス一覧（プレースホルダー） |
| Blog | 完了 | src/app/blog/page.tsx | 左右レイアウト＋罫線スタイル |
| Career | 完了 | src/app/career/page.tsx | Value セクション（プレースホルダー） |
| Contact | 完了 | src/app/contact/page.tsx | フォーム（ボタン文言プレースホルダー「aaaaaa」） |
| Header | 完了 | src/components/Header.tsx | 現在ページのハイライト表示（text-primary） |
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

### 優先度: 高 - カンプ差分修正（要対応）

> **重要**: 修正前に必ず該当するカンプ画像を読み込んで確認すること
> **差分レポート**: `docs/COMP_DIFF_REPORT.md` に56項目の詳細チェックリストあり

---

## カンプ画像対応表

| 画像 | 内容 | 対応ページ/コンポーネント |
|------|------|---------------------------|
| 1.png | トップページ全体（PC） | `src/app/page.tsx` |
| 2.png | Missionページ（PC） | `src/app/mission/page.tsx` |
| 3.png | Companyページ（PC） | `src/app/company/page.tsx` |
| 4.png | Servicesページ（PC） | `src/app/services/page.tsx` |
| 5.png | Blogページ（PC） | `src/app/blog/page.tsx` |
| 6.png | Careerページ（PC） | `src/app/career/page.tsx` |
| 7.png | Contactページ（PC） | `src/app/contact/page.tsx` |
| 8.png | （空白） | - |
| 9.png | Servicesページ（SP） | `src/app/services/page.tsx` |
| 10.png | （空白） | - |
| 11.png | トップページ上部拡大 | `src/app/page.tsx`, `src/components/Header.tsx` |

**カンプフォルダ**: `C:\Users\tench\Downloads\TOMO LINK HPデザイン`

---

## ページ別・セクション別 修正チェックリスト

### 共通コンポーネント

#### Header（src/components/Header.tsx）
- **カンプ参照**: 全画像のヘッダー部分、特に 2.png〜7.png
- [x] 現在ページのナビリンクをオレンジ色（text-primary）にする
  - `usePathname()` を使用して現在パスを取得し、一致するリンクに適用済み

#### Footer（src/components/Footer.tsx）
- **カンプ参照**: 1.png〜7.png の最下部
- [x] Career/Contactカードのレイアウト → 一致確認済み
- [x] アクセントカラー配置 → 一致確認済み

---

### トップページ（src/app/page.tsx）
- **カンプ参照**: 1.png, 11.png

#### ヒーローセクション
- [x] キャッチコピー「納得できる選択を、一緒に。」
- [x] オレンジグラデーション背景 + 波線パターン

#### Missionセクション
- [x] 「M**iss**ion」のアクセント
- [x] 左右レイアウト（画像左、テキスト右）
- [x] 「私たちについて」ボタン

#### What We Doセクション
- [x] 左右レイアウト（タイトル左、テキスト右）
- [x] 「私たちがやっていること」サブタイトル

#### Servicesセクション
- [x] 「Serv**ice**s」のアクセント
- [x] 左にタイトル、右にサービス一覧

#### Blogセクション
- [x] 「Bl**og**」のアクセント
- [x] 左にタイトル、右に記事一覧

#### Careerセクション
- [x] 「**Ca**reer」のアクセント
- [x] 緑の丘背景 + 画像グリッド

---

### Missionページ（src/app/mission/page.tsx）
- **カンプ参照**: 2.png

#### ページヘッダー
- [x] 「M**iss**ion」のアクセント
- [x] 「ミッション」サブタイトル

#### 代表メッセージセクション
- [x] 左に画像、右にテキスト
- [x] 代表名「**伊藤** ともみ」のアクセント
- [x] 「代表メッセージ ───」ラベル

#### Our Mission / Our Vision セクション
- [x] 「Our M**iss**ion」「Our V**is**ion」のアクセント
- [x] 左右レイアウト

#### Careerセクション（ページ内CTA）
- [x] 緑の丘背景
- [x] 画像グリッド4枚

---

### Companyページ（src/app/company/page.tsx）
- **カンプ参照**: 3.png

#### ページヘッダー
- [x] 「**Comp**any」のアクセント
- [x] 「会社概要」サブタイトル

#### 会社概要テーブル
- [x] テーブル項目: 会社名、所在地、設立、事業内容、代表者
- [x] 地図プレースホルダー
- [x] 角丸カード内にテーブル

---

### Servicesページ（src/app/services/page.tsx）
- **カンプ参照**: 4.png（PC）, 9.png（SP）

#### ページヘッダー
- [x] 「Serv**ice**s」のアクセント
- [x] 「事業内容」サブタイトル

#### What We Doセクション
- [x] 左右レイアウト

#### サービス一覧
- [x] 4サービス（コンサルティング事業、人生キャリアメンタルサポート、物販代理店事業、サロン店舗運営その他）
- [x] 各サービス: 左にテキスト、右に画像

---

### Blogページ（src/app/blog/page.tsx）
- **カンプ参照**: 5.png

#### ページヘッダー
- [x] 「Bl**og**」のアクセント
- [x] 「ブログ」サブタイトル

#### 記事一覧セクション
- [x] **レイアウト修正**: 左にタイトル「Blog」、右に記事一覧（横並び）
- [x] **カードスタイル修正**: 白背景カード → 背景なし + 上下罫線（border-b border-gray-200）
- [x] 記事カード: 左に画像、右にカテゴリ+タイトル

---

### Careerページ（src/app/career/page.tsx）
- **カンプ参照**: 6.png

#### ヒーローセクション
- [x] 左右レイアウト（キャッチコピー左、説明右）

#### Valueセクション
- [x] 「**Val**ue」のアクセント
- [x] 「バリュー」サブタイトル
- [x] 白カード内に4項目

---

### Contactページ（src/app/contact/page.tsx）
- **カンプ参照**: 7.png

#### ページヘッダー + フォーム
- [x] 「Con**ta**ct」のアクセント
- [x] 「お問い合わせ」サブタイトル
- [x] 左にタイトル、右にフォーム（横並び）

#### フォーム項目
- [x] お名前、会社名、メールアドレス、電話番号、お問い合わせ種別、お問い合わせ内容
- [x] 「個人情報取扱についてに同意する」チェックボックス
- [x] 送信ボタン（薄オレンジ背景）

---

## 修正作業の手順

1. **カンプ画像を読み込む**: 該当ページのカンプ画像をReadツールで読み込む
2. **実装コードを読み込む**: 対応するtsxファイルを読み込む
3. **目視比較**: カンプと実装を1セクションずつ比較
4. **差分修正**: 相違点があれば修正
5. **確認**: 修正後、再度カンプと比較して一致を確認
6. **チェックリスト更新**: 完了した項目にチェックを入れる

---

### 優先度: 中 - その他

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

---

## 必要素材リスト

> **重要**: 現在はCSSでプレースホルダー画像（丘と雲のイラスト）を描画中。
> 本番公開時に全て実画像へ差し替えが必要です。

```json
{
  "projectName": "TOMO LINK",
  "extractedAt": "2026-02-15",
  "note": "現在はCSSでプレースホルダー画像を描画中。本番公開時に実画像へ差し替え必要。",
  "assets": [
    {
      "id": "logo-main",
      "fileName": "logo.png",
      "destPath": "public/images/logo.png",
      "page": "共通",
      "usage": "ヘッダーロゴ（現在テキストロゴ使用中）",
      "shootingNote": "企業ロゴ（横長）。テキストロゴ継続の場合は不要",
      "size": "180x45px推奨"
    },
    {
      "id": "logo-square",
      "fileName": "logo-square.png",
      "destPath": "public/images/logo-square.png",
      "page": "共通",
      "usage": "正方形ロゴ（favicon等）",
      "shootingNote": "正方形バージョンのロゴ",
      "size": "512x512px"
    },
    {
      "id": "logo-only",
      "fileName": "logo-only.png",
      "destPath": "public/images/logo-only.png",
      "page": "共通",
      "usage": "シンボルマークのみ",
      "shootingNote": "テキストなしのシンボル部分",
      "size": "256x256px"
    },
    {
      "id": "og-image",
      "fileName": "og-image.jpg",
      "destPath": "public/images/og-image.jpg",
      "page": "共通",
      "usage": "OGP画像（SNSシェア用）",
      "shootingNote": "キャッチコピー「納得できる選択を、一緒に。」入り",
      "size": "1200x630px"
    },
    {
      "id": "ceo",
      "fileName": "ceo.jpg",
      "destPath": "public/images/ceo.jpg",
      "page": "Mission",
      "usage": "代表者写真（代表メッセージセクション）",
      "shootingNote": "伊藤ともみ代表のポートレート（縦長、4:5比率）",
      "size": "640x800px"
    },
    {
      "id": "mission",
      "fileName": "mission.jpg",
      "destPath": "public/images/mission.jpg",
      "page": "TOP",
      "usage": "TOPページMissionセクション画像",
      "shootingNote": "企業イメージ・雰囲気写真（縦長、4:5比率）",
      "size": "640x800px"
    },
    {
      "id": "service-01",
      "fileName": "service-01.jpg",
      "destPath": "public/images/service-01.jpg",
      "page": "TOP, Services",
      "usage": "コンサルティング事業",
      "shootingNote": "ビジネスコンサルのイメージ（打合せ、提案シーン等）",
      "size": "800x600px（4:3）"
    },
    {
      "id": "service-02",
      "fileName": "service-02.jpg",
      "destPath": "public/images/service-02.jpg",
      "page": "TOP, Services",
      "usage": "人生キャリアメンタルサポート",
      "shootingNote": "カウンセリング・相談のイメージ（温かい雰囲気）",
      "size": "800x600px（4:3）"
    },
    {
      "id": "service-03",
      "fileName": "service-03.jpg",
      "destPath": "public/images/service-03.jpg",
      "page": "TOP, Services",
      "usage": "物販代理店事業",
      "shootingNote": "物販・ビジネスのイメージ（商品、EC等）",
      "size": "800x600px（4:3）"
    },
    {
      "id": "service-04",
      "fileName": "service-04.jpg",
      "destPath": "public/images/service-04.jpg",
      "page": "TOP, Services",
      "usage": "サロン店舗運営その他",
      "shootingNote": "サロン・店舗のイメージ（内観、サービス風景）",
      "size": "800x600px（4:3）"
    },
    {
      "id": "blog-01",
      "fileName": "blog-01.jpg",
      "destPath": "public/images/blog/blog-01.jpg",
      "page": "TOP, Blog",
      "usage": "ブログサムネイル1（news-1）",
      "shootingNote": "ブログ記事用画像",
      "size": "640x400px（16:10）"
    },
    {
      "id": "blog-02",
      "fileName": "blog-02.jpg",
      "destPath": "public/images/blog/blog-02.jpg",
      "page": "TOP, Blog",
      "usage": "ブログサムネイル2（news-2）",
      "shootingNote": "ブログ記事用画像",
      "size": "640x400px（16:10）"
    },
    {
      "id": "blog-03",
      "fileName": "blog-03.jpg",
      "destPath": "public/images/blog/blog-03.jpg",
      "page": "TOP, Blog",
      "usage": "ブログサムネイル3（news-3）",
      "shootingNote": "ブログ記事用画像",
      "size": "640x400px（16:10）"
    },
    {
      "id": "blog-04",
      "fileName": "blog-04.jpg",
      "destPath": "public/images/blog/blog-04.jpg",
      "page": "Blog",
      "usage": "ブログサムネイル4（news-4）",
      "shootingNote": "ブログ記事用画像",
      "size": "640x400px（16:10）"
    },
    {
      "id": "blog-05",
      "fileName": "blog-05.jpg",
      "destPath": "public/images/blog/blog-05.jpg",
      "page": "Blog",
      "usage": "ブログサムネイル5（news-5）",
      "shootingNote": "ブログ記事用画像",
      "size": "640x400px（16:10）"
    },
    {
      "id": "blog-06",
      "fileName": "blog-06.jpg",
      "destPath": "public/images/blog/blog-06.jpg",
      "page": "Blog",
      "usage": "ブログサムネイル6（news-6）",
      "shootingNote": "ブログ記事用画像",
      "size": "640x400px（16:10）"
    },
    {
      "id": "career-01",
      "fileName": "career-01.jpg",
      "destPath": "public/images/career-01.jpg",
      "page": "TOP, Mission",
      "usage": "採用セクション画像1（左上）",
      "shootingNote": "チーム・働く雰囲気（正方形）",
      "size": "600x600px"
    },
    {
      "id": "career-02",
      "fileName": "career-02.jpg",
      "destPath": "public/images/career-02.jpg",
      "page": "TOP, Mission",
      "usage": "採用セクション画像2（右上）",
      "shootingNote": "チーム・働く雰囲気（正方形）",
      "size": "600x600px"
    },
    {
      "id": "career-03",
      "fileName": "career-03.jpg",
      "destPath": "public/images/career-03.jpg",
      "page": "TOP, Mission",
      "usage": "採用セクション画像3（左下）",
      "shootingNote": "チーム・働く雰囲気（正方形）",
      "size": "600x600px"
    },
    {
      "id": "career-04",
      "fileName": "career-04.jpg",
      "destPath": "public/images/career-04.jpg",
      "page": "TOP, Mission",
      "usage": "採用セクション画像4（右下）",
      "shootingNote": "チーム・働く雰囲気（正方形）",
      "size": "600x600px"
    }
  ],
  "summary": {
    "totalAssets": 20,
    "categories": {
      "ロゴ関連": 3,
      "OGP": 1,
      "代表者・ミッション": 2,
      "サービス": 4,
      "ブログ": 6,
      "採用": 4
    }
  },
  "cssPlaceholderLocations": [
    {
      "file": "src/app/page.tsx",
      "section": "MissionSection",
      "description": "丘と雲のCSSイラスト → mission.jpg に差し替え"
    },
    {
      "file": "src/app/page.tsx",
      "section": "ServicesSection",
      "description": "4つの丘と雲のCSSイラスト → service-01〜04.jpg に差し替え"
    },
    {
      "file": "src/app/page.tsx",
      "section": "BlogSection",
      "description": "3つの丘と雲のCSSイラスト → blog-01〜03.jpg に差し替え"
    },
    {
      "file": "src/app/page.tsx",
      "section": "CareerSection",
      "description": "4つの丘と雲のCSSイラスト → career-01〜04.jpg に差し替え"
    },
    {
      "file": "src/app/mission/page.tsx",
      "section": "代表メッセージ",
      "description": "丘と雲のCSSイラスト → ceo.jpg に差し替え"
    },
    {
      "file": "src/app/mission/page.tsx",
      "section": "Careerセクション",
      "description": "4つの丘と雲のCSSイラスト → career-01〜04.jpg に差し替え（TOP共通）"
    },
    {
      "file": "src/app/services/page.tsx",
      "section": "サービス一覧",
      "description": "4つの丘と雲のCSSイラスト → service-01〜04.jpg に差し替え（TOP共通）"
    },
    {
      "file": "src/app/blog/page.tsx",
      "section": "記事一覧",
      "description": "6つの丘と雲のCSSイラスト → blog-01〜06.jpg に差し替え"
    }
  ]
}
```
