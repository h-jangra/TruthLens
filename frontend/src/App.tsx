import { useState } from "react"

export default function App() {
  const [text, setText] = useState("")
  const [result, setResult] = useState<any>(null)

  const analyze = () => {
    setResult({
      score: 68,
      verdict: "Uncertain",
      claims: 2,
      sources: ["Reuters", "PolitiFact"]
    })
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center p-6">

      <header className="w-full max-w-4xl flex justify-between items-center mb-10">
        <h1 className="text-2xl font-bold text-blue-400">TruthLens</h1>
        <nav className="space-x-6 text-sm text-gray-300">
          <button className="hover:text-white">Home</button>
          <button className="hover:text-white">Analyze</button>
          <button className="hover:text-white">About</button>
        </nav>
      </header>

      <div className="w-full max-w-3xl bg-slate-900 rounded-xl p-6 shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Fact Check Content</h2>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste text, tweet, or article here..."
          className="w-full h-40 p-4 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={analyze}
          className="mt-4 w-full bg-blue-600 hover:bg-blue-500 transition rounded-lg py-3 font-medium"
        >
          Analyze Truth
        </button>
      </div>

      {result && (
        <div className="w-full max-w-3xl mt-8 bg-slate-900 rounded-xl p-6 shadow-lg">
          <h3 className="text-lg font-semibold mb-4">Analysis Result</h3>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-slate-800 p-4 rounded-lg">
              <p className="text-gray-400">Credibility Score</p>
              <p className="text-xl font-bold text-green-400">{result.score}%</p>
            </div>

            <div className="bg-slate-800 p-4 rounded-lg">
              <p className="text-gray-400">Verdict</p>
              <p className="text-xl font-bold">{result.verdict}</p>
            </div>

            <div className="bg-slate-800 p-4 rounded-lg">
              <p className="text-gray-400">Claims Detected</p>
              <p className="text-xl font-bold">{result.claims}</p>
            </div>

            <div className="bg-slate-800 p-4 rounded-lg">
              <p className="text-gray-400">Sources</p>
              <p className="text-sm">{result.sources.join(", ")}</p>
            </div>
          </div>
        </div>
      )}

      <footer className="mt-12 text-gray-500 text-sm">
        TruthLens © 2026
      </footer>

    </div>
  )
}
