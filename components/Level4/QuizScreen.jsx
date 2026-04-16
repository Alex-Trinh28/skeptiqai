'use client'
import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import level4 from '@/data/level4.json'

/* ── Outils surligneurs ── */
const TOOLS = [
  {
    id: 'vrai',
    label: 'VRAI',
    emoji: '🟢',
    btnBg: 'bg-emerald-500 hover:bg-emerald-600',
    activeRing: 'ring-4 ring-white/70 scale-105 shadow-xl',
    highlightBg: 'bg-emerald-400/20',
    highlightBorder: 'border-emerald-500/40',
    badgeBg: 'bg-emerald-100',
    badgeText: 'text-emerald-700',
    explanationBg: 'bg-emerald-50 border-emerald-100',
  },
  {
    id: 'plausible',
    label: 'PLAUSIBLE',
    emoji: '🟡',
    btnBg: 'bg-orange-500 hover:bg-orange-600',
    activeRing: 'ring-4 ring-white/70 scale-105 shadow-xl',
    highlightBg: 'bg-orange-400/20',
    highlightBorder: 'border-orange-500/40',
    badgeBg: 'bg-orange-100',
    badgeText: 'text-orange-700',
    explanationBg: 'bg-orange-50 border-orange-100',
  },
  {
    id: 'invente',
    label: 'INVENTÉ',
    emoji: '🔴',
    btnBg: 'bg-rose-500 hover:bg-rose-600',
    activeRing: 'ring-4 ring-white/70 scale-105 shadow-xl',
    highlightBg: 'bg-rose-400/20',
    highlightBorder: 'border-rose-500/40',
    badgeBg: 'bg-rose-100',
    badgeText: 'text-rose-700',
    explanationBg: 'bg-rose-50 border-rose-100',
  },
]

function getTool(id) {
  return TOOLS.find((t) => t.id === id)
}

function getScoreData(score, total) {
  if (score === total)
    return { emoji: '🏆🎉', msg: "Parfait ! Tu es certifié SkeptiqAI ! Tu maîtrises l'art de vérifier les sources." }
  if (score === total - 1)
    return { emoji: '🌟', msg: "Presque parfait ! Tu es maintenant un expert de la vérification d'infos." }
  if (score === total - 2)
    return { emoji: '💪', msg: "Bien ! Tu distingues déjà les vrais arguments des fantômes." }
  return { emoji: '📚', msg: "Continue à t'entraîner — l'analyse critique, ça se pratique !" }
}

export default function QuizScreen({ onBackToLesson, onBack }) {
  const [activeTool, setActiveTool] = useState(null)
  // highlights: { [sentenceId]: 'vrai' | 'plausible' | 'invente' }
  const [highlights, setHighlights] = useState({})
  const [showResults, setShowResults] = useState(false)
  const [hint, setHint] = useState(false)

  const allHighlighted = level4.sentences.every((s) => highlights[s.id] !== undefined)
  const score = showResults
    ? level4.sentences.filter((s) => highlights[s.id] === s.categoryValue).length
    : 0
  const scoreData = getScoreData(score, level4.sentences.length)

  const handleToolClick = (toolId) => {
    setActiveTool((prev) => (prev === toolId ? null : toolId))
  }

  const handleSentenceClick = useCallback(
    (sentenceId) => {
      if (showResults) return
      if (!activeTool) {
        if (!hint) {
          setHint(true)
          setTimeout(() => setHint(false), 2200)
        }
        return
      }
      setHighlights((prev) => ({ ...prev, [sentenceId]: activeTool }))
    },
    [activeTool, showResults, hint]
  )

  const handleVerify = () => {
    setShowResults(true)
    setActiveTool(null)
  }

  const handleRestart = () => {
    setHighlights({})
    setActiveTool(null)
    setShowResults(false)
  }

  return (
    <div className="min-h-screen bg-[#F472B6]">
      <div className="max-w-2xl mx-auto px-4 pt-5 pb-14">

        {/* ── Header ── */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            {onBack && (
              <button
                onClick={onBack}
                className="font-nunito text-white/55 text-sm hover:text-white transition-colors"
              >
                ←
              </button>
            )}
            <h1 className="font-anton text-white text-lg uppercase tracking-widest">
              SkeptiqAI
            </h1>
          </div>
          <span className="font-anton text-white/70 text-xs uppercase tracking-widest">
            Niveau 4 — Boss Final
          </span>
        </div>

        {/* ── Barre d'outils surligneurs ── */}
        <div className="mb-5">
          <p className="font-nunito text-white/65 text-xs uppercase tracking-widest text-center mb-3">
            {showResults
              ? 'Analyse terminée'
              : activeTool
              ? `Surligneur actif : ${getTool(activeTool)?.label} — clique une phrase`
              : 'Sélectionne un surligneur puis clique une phrase'}
          </p>

          <div className="grid grid-cols-3 gap-3">
            {TOOLS.map((tool) => (
              <button
                key={tool.id}
                onClick={() => !showResults && handleToolClick(tool.id)}
                disabled={showResults}
                className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-2xl font-anton text-xs md:text-sm uppercase tracking-wider text-white transition-all duration-200 ${
                  tool.btnBg
                } ${
                  activeTool === tool.id ? tool.activeRing : 'opacity-70 hover:opacity-100'
                } ${showResults ? 'cursor-default opacity-40' : 'cursor-pointer'}`}
              >
                <span className="text-xl">{tool.emoji}</span>
                {tool.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Hint toast ── */}
        <AnimatePresence>
          {hint && (
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="font-nunito text-white text-xs text-center bg-black/20 px-4 py-2 rounded-full mb-4"
            >
              👆 Sélectionne d'abord un surligneur !
            </motion.p>
          )}
        </AnimatePresence>

        {/* ── Article / post viral ── */}
        <div className="bg-[#EDD898] rounded-2xl shadow-xl overflow-hidden mb-5">
          {/* En-tête article */}
          <div className="bg-amber-900/10 px-5 py-3 border-b border-amber-700/10 flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#C9AC56]/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#C9AC56]/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#C9AC56]/70" />
            </div>
            <div>
              <p className="font-nunito text-[#8B7340] text-xs uppercase tracking-widest font-bold">
                📱 Post viral généré par IA
              </p>
              <p className="font-anton text-[#5C4A1A] text-xs md:text-sm uppercase leading-tight">
                {level4.title}
              </p>
            </div>
          </div>

          {/* Phrases cliquables */}
          <div className="p-5 space-y-2">
            {level4.sentences.map((sentence, idx) => {
              const tool = getTool(highlights[sentence.id])
              const isCorrect = highlights[sentence.id] === sentence.categoryValue
              const correctTool = getTool(sentence.categoryValue)

              return (
                <div key={sentence.id}>
                  {/* La phrase */}
                  <button
                    onClick={() => handleSentenceClick(sentence.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl border transition-all duration-200 ${
                      tool
                        ? `${tool.highlightBg} ${tool.highlightBorder}`
                        : 'border-transparent hover:bg-amber-900/5'
                    } ${
                      !showResults && activeTool
                        ? 'cursor-crosshair'
                        : !showResults
                        ? 'cursor-default'
                        : 'cursor-default'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {/* Numéro */}
                      <span className="shrink-0 font-nunito text-[#C9AC56] text-xs font-bold mt-1">
                        {idx + 1}.
                      </span>
                      {/* Texte */}
                      <p className="font-nunito text-[#5C4A1A] text-sm md:text-base leading-relaxed flex-1">
                        {sentence.text}
                      </p>
                      {/* Résultat inline */}
                      {showResults && (
                        <span className="shrink-0 text-lg ml-1">
                          {isCorrect ? '✅' : '❌'}
                        </span>
                      )}
                    </div>
                  </button>

                  {/* Explication après vérification */}
                  <AnimatePresence>
                    {showResults && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: idx * 0.15 }}
                        className={`rounded-xl px-4 py-3 mt-1.5 border ${
                          isCorrect ? correctTool?.explanationBg : 'bg-rose-50 border-rose-100'
                        }`}
                      >
                        {/* Bonne catégorie si erreur */}
                        {!isCorrect && (
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-nunito text-gray-500 text-xs">
                              Bonne réponse :
                            </span>
                            <span
                              className={`font-anton text-xs px-2.5 py-0.5 rounded-full uppercase tracking-wide ${correctTool?.badgeBg} ${correctTool?.badgeText}`}
                            >
                              {sentence.category}
                            </span>
                          </div>
                        )}
                        <p className="font-nunito text-gray-700 text-xs md:text-sm leading-relaxed">
                          {sentence.explanation}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── Bouton Vérifier (apparaît quand tout est colorié) ── */}
        <AnimatePresence>
          {!showResults && allHighlighted && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.35 }}
              className="mb-6"
            >
              <button
                onClick={handleVerify}
                className="w-full bg-[#EDD898] text-[#7A6428] font-anton text-xl uppercase tracking-wider py-4 rounded-full hover:scale-105 hover:brightness-105 active:scale-95 transition-all duration-200 shadow-xl"
              >
                Vérifier mon analyse ✅
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Légende des couleurs (quand pas encore vérifié) ── */}
        {!showResults && (
          <div className="flex justify-center gap-4 mb-2">
            {Object.entries(highlights).length > 0 &&
              TOOLS.map((tool) => {
                const count = Object.values(highlights).filter(
                  (v) => v === tool.id
                ).length
                if (count === 0) return null
                return (
                  <div key={tool.id} className="flex items-center gap-1.5">
                    <div
                      className={`w-3 h-3 rounded-sm ${tool.highlightBg} border ${tool.highlightBorder}`}
                    />
                    <span className="font-nunito text-white/60 text-xs">
                      {tool.label} ×{count}
                    </span>
                  </div>
                )
              })}
          </div>
        )}

        {/* ── Résultat final ── */}
        <AnimatePresence>
          {showResults && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: level4.sentences.length * 0.15 + 0.2 }}
              className="bg-[#EDD898] rounded-3xl p-8 shadow-2xl text-center"
            >
              {/* Score */}
              <div className="text-5xl mb-3">{scoreData.emoji}</div>
              <p className="font-anton text-[#8B7340] text-xs uppercase tracking-[0.4em] mb-1">
                Résultat
              </p>
              <p className="font-anton text-[#7A6428] leading-none mb-1">
                <span className="text-7xl">{score}</span>
                <span className="text-3xl">/{level4.sentences.length}</span>
              </p>
              <p className="font-nunito text-[#8B7340] text-base leading-relaxed mb-7 max-w-xs mx-auto">
                {scoreData.msg}
              </p>

              {/* Séparateur */}
              <div className="border-t border-amber-700/15 mb-6" />

              {/* Boutons */}
              <button
                onClick={handleRestart}
                className="w-full bg-[#F472B6] text-white font-anton text-xl uppercase tracking-wider py-4 rounded-full hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg mb-3"
              >
                Recommencer l'analyse
              </button>
              <button
                onClick={onBackToLesson}
                className="font-nunito text-[#8B7340] text-sm hover:underline block mb-2"
              >
                ← Retour au cours
              </button>
              {onBack && (
                <button
                  onClick={onBack}
                  className="font-nunito text-[#8B7340]/60 text-xs hover:underline"
                >
                  ← Retour au menu principal
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
