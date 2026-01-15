import Link from "next/link"
import { Github, Twitter } from "lucide-react"

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-white">
      {/* ヘッダー */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="w-full px-4 sm:px-6 lg:px-12">
          <div className="flex justify-between items-center h-16">
            {/* ロゴ */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">AI</span>
                </div>
                <span className="text-xl font-bold text-slate-800">AI-DHub</span>
              </Link>
            </div>

            {/* ナビゲーション */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/features" className="text-slate-600 hover:text-slate-900 text-sm font-medium transition-colors">
                Features
              </Link>
              <Link href="/article" className="text-slate-600 hover:text-slate-900 text-sm font-medium transition-colors">
                Knowledge
              </Link>
              <Link href="/ai-driven-dev" className="text-slate-600 hover:text-slate-900 text-sm font-medium transition-colors">
                AI-Driven Dev
              </Link>
              <Link href="/community" className="text-slate-600 hover:text-slate-900 text-sm font-medium transition-colors">
                Community
              </Link>
              <Link href="/about" className="text-slate-600 hover:text-slate-900 text-sm font-medium transition-colors">
                About
              </Link>
            </nav>

            {/* CTA ボタン */}
            <div className="flex items-center gap-4">
              <Link
                href="/dashboard"
                className="hidden sm:inline-flex px-4 py-2 text-sm font-medium text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main>
        {children}
      </main>

      {/* フッター */}
      <footer className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* ブランド */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">AI</span>
                </div>
                <span className="text-xl font-bold">AI-DHub</span>
              </div>
              <p className="text-slate-400 text-sm mb-4">
                AI-Driven Development Hub
              </p>
              <p className="text-slate-500 text-sm max-w-md">
                AI駆動開発を実践する中で得られた知見とOSSコードを公開し、開発者コミュニティとともに成長するプラットフォームです。
              </p>
            </div>

            {/* リンク */}
            <div>
              <h4 className="font-semibold mb-4">Links</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link href="/features" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link href="/article" className="hover:text-white transition-colors">Knowledge</Link></li>
                <li><Link href="/ai-driven-dev" className="hover:text-white transition-colors">AI-Driven Dev</Link></li>
                <li><Link href="/community" className="hover:text-white transition-colors">Community</Link></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link href="/terms" className="hover:text-white transition-colors">利用規約</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition-colors">プライバシーポリシー</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">お問い合わせ</Link></li>
              </ul>
            </div>
          </div>

          {/* ソーシャル & コピーライト */}
          <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © 2025 AI-DHub. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
