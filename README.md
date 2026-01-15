# WordPress Clone

Next.js で構築された WordPress ライクな CMS 管理画面

## 技術スタック

- **フレームワーク**: Next.js 15 (App Router)
- **言語**: TypeScript
- **データベース**: PostgreSQL
- **ORM**: Prisma
- **認証**: NextAuth.js v5
- **スタイリング**: Tailwind CSS + shadcn/ui
- **エディター**: TipTap
- **状態管理**: TanStack Query (React Query)
- **フォーム**: React Hook Form + Zod

## セットアップ手順

> **🐳 Docker使用を推奨**: PostgreSQLをDockerで起動する方法は **[DOCKER_SETUP.md](./DOCKER_SETUP.md)** を参照してください。

### 1. PostgreSQLの準備

**Docker使用（推奨）**:
```bash
docker-compose up -d
```

**ローカルPostgreSQL使用**:
```bash
createdb wordpress_clone
```

### 2. 依存関係のインストール

```bash
npm install --legacy-peer-deps
```

### 3. 環境変数の設定

`.env.example` を `.env` にコピーして、必要な値を設定してください。

```bash
cp .env.example .env
```

```.env
# Docker使用時
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/wordpress_clone?schema=public"

# ローカルPostgreSQL使用時
# DATABASE_URL="postgresql://username:password@localhost:5432/wordpress_clone?schema=public"

AUTH_SECRET="your-secret-key-here"
AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

AUTH_SECRET は以下のコマンドで生成できます：

```bash
openssl rand -base64 32
```

### 4. データベースのセットアップ

```bash
# Prisma でデータベーススキーマをプッシュ
npm run db:push

# シードデータを投入
npm run db:seed
```

### 5. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで http://localhost:3000 を開いてください。

## デフォルトログイン情報

- **Email**: admin@example.com
- **Password**: admin123

## プロジェクト構造

```
wordpress-clone/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── (auth)/       # 認証画面
│   │   ├── (admin)/      # 管理画面
│   │   └── api/          # API Routes
│   ├── components/       # React コンポーネント
│   ├── hooks/            # カスタムフック
│   ├── lib/              # ユーティリティ関数
│   └── types/            # TypeScript 型定義
├── prisma/               # Prisma スキーマ
└── public/               # 静的ファイル
```

## 主な機能

### 実装済み

- ✅ ユーザー認証（NextAuth.js）
- ✅ 投稿管理（作成・編集・削除）
- ✅ カテゴリー・タグ管理
- ✅ メディアライブラリ（画像アップロード）
- ✅ リッチテキストエディター（TipTap）
- ✅ リビジョン管理
- ✅ レスポンシブデザイン

### 今後実装予定

- ⏳ コメント管理
- ⏳ ユーザー管理
- ⏳ サイト設定
- ⏳ ダッシュボード統計
- ⏳ 検索機能強化
- ⏳ カスタムフィールド

## 開発コマンド

```bash
# 開発サーバー起動
npm run dev

# 本番ビルド
npm run build

# 本番サーバー起動
npm start

# Lint チェック
npm run lint

# Prisma Studio（データベース GUI）
npm run db:studio
```

## ライセンス

MIT
