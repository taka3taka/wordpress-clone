# WordPress Clone - Docker セットアップガイド

## 前提条件

- Docker Desktop がインストールされていること
- Node.js 18以上がインストールされていること

## セットアップ手順

### 1. PostgreSQL を Docker で起動

```bash
# Docker Composeでデータベースを起動
docker-compose up -d

# 起動確認
docker-compose ps

# ログ確認（問題がある場合）
docker-compose logs postgres
```

### 2. 依存関係のインストール

```bash
npm install --legacy-peer-deps
```

### 3. 環境変数の設定

```bash
# .envファイルを作成
cat > .env << 'EOF'
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/wordpress_clone?schema=public"
AUTH_SECRET="$(openssl rand -base64 32)"
AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
EOF
```

または手動で作成：

```bash
cp .env.example .env
```

そして`.env`を編集して`AUTH_SECRET`を設定：

```bash
# ランダムな秘密鍵を生成
openssl rand -base64 32

# 出力された文字列を .env の AUTH_SECRET に貼り付け
```

### 4. データベーススキーマの作成

```bash
npm run db:push
```

### 5. サンプルデータの投入

```bash
npm run db:seed
```

### 6. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで http://localhost:3000 を開いてください。

## デフォルトログイン情報

- **Email**: admin@example.com
- **Password**: admin123

## 便利なコマンド

### Docker 関連

```bash
# データベースを起動
docker-compose up -d

# データベースを停止
docker-compose down

# データベースを停止してボリュームも削除（完全リセット）
docker-compose down -v

# データベースのログを確認
docker-compose logs -f postgres

# PostgreSQL に直接接続
docker-compose exec postgres psql -U postgres -d wordpress_clone
```

### Prisma 関連

```bash
# Prisma Studio でデータベースをGUIで確認
npm run db:studio

# スキーマを再適用
npm run db:push

# データを再投入
npm run db:seed
```

### Next.js 関連

```bash
# 開発サーバー起動
npm run dev

# 本番ビルド
npm run build

# 本番サーバー起動
npm start
```

## トラブルシューティング

### データベース接続エラー

**症状**: `Can't reach database server at localhost:5432`

**解決策**:
```bash
# Dockerコンテナが起動しているか確認
docker-compose ps

# 起動していない場合
docker-compose up -d

# ポート5432が使用中でないか確認
lsof -i :5432
```

### データベースをリセットしたい

```bash
# コンテナとボリュームを削除
docker-compose down -v

# 再起動
docker-compose up -d

# スキーマ再作成
npm run db:push

# データ再投入
npm run db:seed
```

### npm installでエラーが出る

```bash
# node_modulesとロックファイルを削除
rm -rf node_modules package-lock.json

# 再インストール
npm install --legacy-peer-deps
```

## pgAdmin（オプション）

データベースをGUIで管理したい場合は、`docker-compose.yml`のpgAdminのコメントを外してください：

```bash
# docker-compose.ymlを編集してpgAdminのコメントを外す

# 再起動
docker-compose down
docker-compose up -d

# pgAdminにアクセス
open http://localhost:5050

# ログイン情報
# Email: admin@example.com
# Password: admin
```

pgAdmin内でPostgreSQLサーバーを追加：
- Host: postgres
- Port: 5432
- Username: postgres
- Password: postgres

## プロジェクト構造

```
wordpress-clone/
├── docker-compose.yml   # PostgreSQL コンテナ設定
├── package.json         # Node.js 依存関係
├── prisma/
│   ├── schema.prisma   # データベーススキーマ
│   └── seed.ts         # サンプルデータ
├── src/
│   ├── app/            # Next.js App Router
│   ├── components/     # React コンポーネント
│   ├── hooks/          # カスタムフック
│   └── lib/            # ユーティリティ
└── .env                # 環境変数（要作成）
```

## 次のステップ

1. ✅ PostgreSQL起動
2. ✅ npm install
3. ✅ .env作成
4. ✅ データベース初期化
5. ✅ 開発サーバー起動
6. 🎉 http://localhost:3000 でアクセス！
