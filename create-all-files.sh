#!/bin/bash

# このスクリプトは全てのファイルを作成します

BASE_DIR="/home/claude/wordpress-clone"
cd "$BASE_DIR"

# package.json
cat > package.json << 'PKGJSON'
{
  "name": "wordpress-clone",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "db:push": "prisma db push",
    "db:seed": "tsx prisma/seed.ts",
    "db:studio": "prisma studio"
  },
  "dependencies": {
    "@auth/prisma-adapter": "^2.4.2",
    "@hookform/resolvers": "^3.9.0",
    "@prisma/client": "^5.19.1",
    "@tanstack/react-query": "^5.56.2",
    "@tanstack/react-query-devtools": "^5.56.2",
    "@tiptap/extension-image": "^2.6.6",
    "@tiptap/extension-link": "^2.6.6",
    "@tiptap/pm": "^2.6.6",
    "@tiptap/react": "^2.6.6",
    "@tiptap/starter-kit": "^2.6.6",
    "bcryptjs": "^2.4.3",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.1",
    "date-fns": "^3.6.0",
    "lucide-react": "^0.439.0",
    "next": "15.0.2",
    "next-auth": "^5.0.0-beta.20",
    "react": "^19.0.0-rc",
    "react-dom": "^19.0.0-rc",
    "react-dropzone": "^14.2.3",
    "react-hook-form": "^7.53.0",
    "sharp": "^0.33.5",
    "tailwind-merge": "^2.5.2",
    "tailwindcss-animate": "^1.0.7",
    "uuid": "^10.0.0",
    "zod": "^3.23.8"
  },
  "devDependencies": {
    "@tailwindcss/typography": "^0.5.15",
    "@types/bcryptjs": "^2.4.6",
    "@types/node": "^22",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "@types/uuid": "^10.0.0",
    "eslint": "^8",
    "eslint-config-next": "15.0.2",
    "postcss": "^8",
    "prisma": "^5.19.1",
    "tailwindcss": "^3.4.1",
    "tsx": "^4.19.1",
    "typescript": "^5"
  }
}
PKGJSON

echo "✓ package.json created"

# README.md
cat > README.md << 'README'
# WordPress Clone

Next.js で構築された WordPress ライクな CMS 管理画面

## 起動方法

\`\`\`bash
# 1. 依存関係のインストール
npm install

# 2. 環境変数の設定
cp .env.example .env
# .env ファイルを編集してください

# 3. データベースのセットアップ
npm run db:push
npm run db:seed

# 4. 開発サーバーの起動
npm run dev
\`\`\`

## デフォルトログイン情報

- Email: admin@example.com
- Password: admin123

詳細は QUICKSTART.md を参照してください。
README

echo "✓ README.md created"

echo ""
echo "基本ファイルを作成しました！"
echo "次のコマンドを実行してください："
echo "  cd /home/claude/wordpress-clone"
echo "  ls -la"

