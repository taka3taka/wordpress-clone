import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // 管理者ユーザーを作成
  const hashedPassword = await bcrypt.hash('admin123', 10)
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      username: 'admin',
      passwordHash: hashedPassword,
      displayName: '管理者',
      role: 'ADMIN',
    },
  })

  console.log('Created admin user:', admin)

  // デフォルトカテゴリーを作成
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'uncategorized' },
      update: {},
      create: {
        name: '未分類',
        slug: 'uncategorized',
        description: 'デフォルトカテゴリー',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'news' },
      update: {},
      create: {
        name: 'ニュース',
        slug: 'news',
        description: 'ニュース記事',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'tech' },
      update: {},
      create: {
        name: 'テクノロジー',
        slug: 'tech',
        description: '技術関連の記事',
      },
    }),
  ])

  console.log('Created categories:', categories.length)

  // デフォルトタグを作成
  const tags = await Promise.all([
    prisma.tag.upsert({
      where: { slug: 'wordpress' },
      update: {},
      create: {
        name: 'WordPress',
        slug: 'wordpress',
      },
    }),
    prisma.tag.upsert({
      where: { slug: 'nextjs' },
      update: {},
      create: {
        name: 'Next.js',
        slug: 'nextjs',
      },
    }),
    prisma.tag.upsert({
      where: { slug: 'react' },
      update: {},
      create: {
        name: 'React',
        slug: 'react',
      },
    }),
  ])

  console.log('Created tags:', tags.length)

  // サンプル投稿を作成
  const post = await prisma.post.upsert({
    where: { slug: 'hello-world' },
    update: {},
    create: {
      title: 'Hello World',
      slug: 'hello-world',
      content: '<p>WordPress クローンへようこそ！これは最初の投稿です。</p>',
      excerpt: 'WordPress クローンへようこそ！',
      status: 'PUBLISHED',
      authorId: admin.id,
      publishedAt: new Date(),
      categories: {
        create: [
          { categoryId: categories[0].id },
        ],
      },
      tags: {
        create: [
          { tagId: tags[0].id },
        ],
      },
    },
  })

  console.log('Created sample post:', post)

  // デフォルト設定を作成
  const settings = await Promise.all([
    prisma.setting.upsert({
      where: { key: 'site_title' },
      update: {},
      create: {
        key: 'site_title',
        value: 'WordPress Clone',
      },
    }),
    prisma.setting.upsert({
      where: { key: 'site_tagline' },
      update: {},
      create: {
        key: 'site_tagline',
        value: 'Next.js で作られた CMS',
      },
    }),
    prisma.setting.upsert({
      where: { key: 'posts_per_page' },
      update: {},
      create: {
        key: 'posts_per_page',
        value: '10',
      },
    }),
  ])

  console.log('Created settings:', settings.length)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
