import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// GET /api/public/categories - 公開カテゴリー一覧取得
export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      where: {
        posts: {
          some: {
            post: {
              status: "PUBLISHED",
              publishedAt: {
                lte: new Date(),
              },
            },
          },
        },
      },
      select: {
        id: true,
        name: true,
        slug: true,
        _count: {
          select: {
            posts: {
              where: {
                post: {
                  status: "PUBLISHED",
                  publishedAt: {
                    lte: new Date(),
                  },
                },
              },
            },
          },
        },
      },
      orderBy: { name: "asc" },
    })

    return NextResponse.json({ categories })
  } catch (error) {
    console.error("Failed to fetch public categories:", error)
    return NextResponse.json(
      { error: "Failed to fetch categories" },
      { status: 500 }
    )
  }
}
