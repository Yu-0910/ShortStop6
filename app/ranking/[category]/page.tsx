import Link from "next/link"
import { notFound } from "next/navigation"

const categories = [
  { id: "ops", name: "OPS", description: "出塁率+長打率" },
  { id: "avg", name: "打率", description: "AVG" },
  { id: "hr", name: "本塁打", description: "HR" },
  { id: "rbi", name: "打点", description: "RBI" },
  { id: "sb", name: "盗塁", description: "SB" },
  { id: "obp", name: "出塁率", description: "OBP" },
  { id: "slg", name: "長打率", description: "SLG" },
  { id: "hits", name: "安打", description: "H" },
  { id: "runs", name: "得点", description: "R" },
  { id: "games", name: "試合数", description: "G" },
]

// ダミーデータ生成
function generateRankingData(categoryId: string) {
  return Array.from({ length: 20 }, (_, i) => ({
    rank: i + 1,
    name: `選手${i + 1}`,
    team: ["阪神", "広島", "巨人", "DeNA", "中日", "ヤクルト"][i % 6],
    value:
      categoryId === "ops"
        ? (1.1 - i * 0.03).toFixed(3)
        : categoryId === "avg"
          ? (0.35 - i * 0.008).toFixed(3)
          : categoryId === "hr"
            ? 45 - i * 2
            : categoryId === "rbi"
              ? 120 - i * 4
              : categoryId === "sb"
                ? 50 - i * 2
                : categoryId === "obp"
                  ? (0.45 - i * 0.01).toFixed(3)
                  : categoryId === "slg"
                    ? (0.65 - i * 0.015).toFixed(3)
                    : categoryId === "hits"
                      ? 200 - i * 8
                      : categoryId === "runs"
                        ? 110 - i * 4
                        : 143 - i,
    games: 143 - Math.floor(Math.random() * 10),
    playerId: `player-${i + 1}`,
  }))
}

export default async function RankingPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category } = await params
  const cat = categories.find((c) => c.id === category)

  if (!cat) {
    notFound()
  }

  const rankings = generateRankingData(category)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="bg-slate-900/95 backdrop-blur-sm border-b border-slate-700">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="text-yellow-400 hover:text-yellow-300 text-sm mb-2 inline-block">
            ← トップに戻る
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-white">{cat.name}ランキング</h1>
          <p className="text-slate-400 mt-1">2024シーズン セ・リーグ 上位20名</p>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Table */}
        <div className="bg-slate-800/50 rounded-lg overflow-hidden border border-slate-700">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-yellow-400 text-black">
                  <th className="px-4 py-3 text-center font-black w-16">順位</th>
                  <th className="px-4 py-3 text-left font-black">選手名</th>
                  <th className="px-4 py-3 text-center font-black">チーム</th>
                  <th className="px-4 py-3 text-center font-black">試合</th>
                  <th className="px-4 py-3 text-center font-black">{cat.name}</th>
                </tr>
              </thead>
              <tbody>
                {rankings.map((player, idx) => (
                  <tr
                    key={player.playerId}
                    className={`${
                      idx % 2 === 0 ? "bg-slate-800/30" : "bg-slate-900/30"
                    } hover:bg-slate-700/50 transition-colors border-b border-slate-700/50`}
                  >
                    <td className="px-4 py-4 text-center">
                      <span
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-full font-black ${
                          player.rank === 1
                            ? "bg-yellow-400 text-black"
                            : player.rank === 2
                              ? "bg-slate-400 text-black"
                              : player.rank === 3
                                ? "bg-orange-600 text-white"
                                : "bg-slate-700 text-white"
                        }`}
                      >
                        {player.rank}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <Link
                        href={`/players/${player.playerId}`}
                        className="text-white hover:text-yellow-400 font-bold text-lg transition-colors"
                      >
                        {player.name}
                      </Link>
                    </td>
                    <td className="px-4 py-4 text-center text-slate-300">{player.team}</td>
                    <td className="px-4 py-4 text-center text-slate-300 font-mono">{player.games}</td>
                    <td className="px-4 py-4 text-center">
                      <span className="text-2xl font-black text-white font-mono">{player.value}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-700 mt-12 py-8">
        <div className="container mx-auto px-4 text-center text-slate-400">
          <p className="text-sm">© 2025 NPB打撃成績ランキング</p>
        </div>
      </footer>
    </div>
  )
}

export function generateStaticParams() {
  return categories.map((cat) => ({
    category: cat.id,
  }))
}
