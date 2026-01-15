import Link from "next/link"
import {
  Sparkles,
  BookOpen,
  Rocket,
  Code2,
  FileCode,
  Lightbulb,
  GraduationCap,
  ArrowRight,
  CheckCircle,
  Users,
  Zap,
  RefreshCw
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* ヒーローセクション */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-tight">
              AIと開発が融合する、
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                その次のステージへ。
              </span>
            </h1>
            <p className="mt-8 text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
              AI-DHub は、AI駆動開発（AI-Driven Development）を実践する中で
              <strong className="text-slate-800">実際にAIを活用して作成したコード（OSS）</strong>と、
              <strong className="text-slate-800">その開発過程で得られた知見・ノウハウ</strong>を公開するためのサイトです。
            </p>
            <p className="mt-4 text-base text-slate-500 max-w-2xl mx-auto">
              生成AIを積極的に活用した開発プロセスから得られた学びを体系化し、再利用可能なOSSコードとともに整理することで、
              これからAI駆動開発を始める開発者の指針となることを目指しています。
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/article"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
              >
                ナレッジを見る
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/features"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors"
              >
                機能を見る
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3カラム特徴セクション */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Generate */}
            <div className="text-center p-8 rounded-2xl bg-gradient-to-b from-blue-50 to-white border border-blue-100">
              <div className="w-14 h-14 mx-auto bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Sparkles className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Generate（生成）</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                プロンプトからコードを生成し、改善・リファクタリングを支援します。
              </p>
            </div>

            {/* Learn */}
            <div className="text-center p-8 rounded-2xl bg-gradient-to-b from-indigo-50 to-white border border-indigo-100">
              <div className="w-14 h-14 mx-auto bg-indigo-100 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="w-7 h-7 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Learn（学習）</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                AI技術とソフトウェア設計のナレッジを体系的に整理し、いつでも参照できます。
              </p>
            </div>

            {/* Build */}
            <div className="text-center p-8 rounded-2xl bg-gradient-to-b from-violet-50 to-white border border-violet-100">
              <div className="w-14 h-14 mx-auto bg-violet-100 rounded-xl flex items-center justify-center mb-6">
                <Rocket className="w-7 h-7 text-violet-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Build（構築）</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                実プロジェクトに活かせるテンプレートやワークフローを通じて、プロダクト開発を前に進めます。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 提供コンテンツセクション */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">提供コンテンツ</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              AI-DHub が提供するのは、"AI駆動で実際に開発された成果そのもの" と "その開発知見" の2軸です。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* OSSコードライブラリ */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Code2 className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                OSSコードライブラリ
              </h3>
              <p className="text-slate-600 text-sm mb-4">
                AIを活用して実際に開発されたOSSプロジェクトを公開します。
              </p>
              <ul className="space-y-2 text-sm text-slate-500">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  目的と特徴
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  使用技術・構成
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  AIをどの工程で利用したか
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  GitHub リポジトリへのリンク
                </li>
              </ul>
            </div>

            {/* ケーススタディ */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-6">
                <FileCode className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                AI駆動開発プロセスのドキュメント
              </h3>
              <p className="text-slate-600 text-sm mb-4">
                各OSSプロジェクトの開発過程を詳細に公開します。プロンプト例、反復プロセス、改善の流れを含む "開発ストーリー" として提供します。
              </p>
              <p className="text-sm text-slate-500">
                「何を意図し、どのようにAIを使い、どう修正・決定したか」を記録したドキュメントです。
              </p>
            </div>

            {/* 実践的ナレッジ */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-6">
                <Lightbulb className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                実践的ナレッジ（ノウハウ集）
              </h3>
              <p className="text-slate-600 text-sm mb-4">
                AIを利用して開発する際に得られた知見や学びを、記事・Tips・ベストプラクティスとしてまとめます。
              </p>
              <p className="text-sm text-slate-500">
                プロンプトパターン、モデルトラブル対処、設計のコツなど、実務に使える内容を蓄積します。
              </p>
            </div>

            {/* チュートリアル */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <GraduationCap className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                チュートリアル・ガイドライン
              </h3>
              <p className="text-slate-600 text-sm mb-4">
                OSSコードを題材に「どのようにAI駆動開発を行ったか」を学べるチュートリアルを提供します。
              </p>
              <p className="text-sm text-slate-500">
                仕様検討 → 設計 → コード生成 → リファクタリング → ドキュメント化 の流れを体系化したガイドラインです。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI駆動開発とはセクション */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                AI駆動開発<br />
                <span className="text-slate-500 text-2xl">（AI-Driven Development）とは</span>
              </h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                AI駆動開発とは、AIを単なる補助ツールとしてではなく、開発プロセス全体を推進するエンジンとして位置づける開発スタイルです。
              </p>
              <p className="text-slate-600 mb-8">
                このループを高速に回すことで、開発スピードの向上、品質の安定、ナレッジの再利用を同時に実現することを目指します。
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                  開発スピードの向上
                </span>
                <span className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium">
                  品質の安定
                </span>
                <span className="px-4 py-2 bg-violet-50 text-violet-700 rounded-full text-sm font-medium">
                  ナレッジの再利用
                </span>
              </div>
            </div>

            {/* ステップ図 */}
            <div className="bg-slate-50 rounded-2xl p-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">仕様・要件をプロンプトとして言語化</h4>
                    <p className="text-sm text-slate-600">開発者が仕様・要件をプロンプトとして言語化する</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">AIがコードや設計案を生成</h4>
                    <p className="text-sm text-slate-600">AIがコードや設計案を生成する</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">レビュー・修正し、知見を蓄積</h4>
                    <p className="text-sm text-slate-600">開発者がレビュー・修正し、知見をナレッジとして蓄積する</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    4
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">AIがさらに良い提案を行う</h4>
                    <p className="text-sm text-slate-600">蓄積されたナレッジを元に、AIがさらに良い提案を行う</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-slate-200 text-center">
                <RefreshCw className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <p className="text-sm text-slate-600 font-medium">このループを高速に回す</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ユーザーへの価値セクション */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">AI-DHub がもたらす価値</h2>
            <p className="text-slate-400">開発者の生産性を最大化するために</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start gap-4 p-6 bg-white/5 rounded-xl">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <Zap className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">設計や価値検討に集中</h3>
                <p className="text-slate-400 text-sm">
                  コードを書く時間を減らし、設計や価値検討に集中できます。
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-white/5 rounded-xl">
              <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">知見の一元管理</h3>
                <p className="text-slate-400 text-sm">
                  プロジェクトごとに散らばりがちな知見を、AIとともに一箇所に集約できます。
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-white/5 rounded-xl">
              <div className="w-12 h-12 bg-violet-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-violet-400" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">チームでの共有</h3>
                <p className="text-slate-400 text-sm">
                  チームメンバー間で、共通の開発スタイルとナレッジを共有できます。
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-white/5 rounded-xl">
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <Rocket className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">新技術へのキャッチアップ</h3>
                <p className="text-slate-400 text-sm">
                  新しい技術領域でも、AIとナレッジを頼りにキャッチアップが容易になります。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* コミュニティセクション */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              コミュニティとともに進化するプラットフォーム
            </h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              AI-DHub は、開発者コミュニティとともに成長していくことを前提としています。
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-10">
              <div className="px-6 py-3 bg-slate-100 rounded-full text-slate-700 text-sm">
                新機能や新ツールの追加
              </div>
              <div className="px-6 py-3 bg-slate-100 rounded-full text-slate-700 text-sm">
                ナレッジ記事・チュートリアルの拡充
              </div>
              <div className="px-6 py-3 bg-slate-100 rounded-full text-slate-700 text-sm">
                AI駆動開発のベストプラクティスの共有
              </div>
            </div>

            <p className="text-slate-500 text-sm mb-8">
              今後、ユーザーからのフィードバックやコントリビューションの仕組みも順次追加していく予定です。
            </p>

            <Link
              href="/community"
              className="inline-flex items-center gap-2 px-6 py-3 text-base font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
            >
              コミュニティに参加する
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
