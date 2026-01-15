#!/bin/bash

echo "WordPress Clone プロジェクトのセットアップを開始します..."

# ディレクトリ構造の作成
mkdir -p src/app/\(admin\)/{dashboard,posts/{new,\[id\]/edit},media,categories,tags,comments,users,settings}
mkdir -p src/app/\(auth\)/login
mkdir -p src/app/api/{auth/\[...nextauth\],posts/\[id\],media,categories,tags}
mkdir -p src/components/{admin,editors,ui}
mkdir -p src/hooks
mkdir -p src/lib/validators
mkdir -p src/types
mkdir -p prisma
mkdir -p public/uploads

echo "ディレクトリ構造を作成しました"
echo "次に npm install を実行してください"

