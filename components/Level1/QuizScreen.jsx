'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import questions from '@/data/level1.json'

const CATEGORIES = [
  {
    label: 'VRAI',
    value: 'Vrai',
    bg: 'bg-emerald-500',
    hover: 'hover:bg-emerald-600',
    ring: 'ring-emerald-300',
    resultColor: 'text-emerald-600',
    resultBg: 'bg-emerald-50 border-emerald-100',
  },
  {
    label: 'PLAUSIBLE',
    value: 'Plausible',
    bg: 'bg-orange-500',
    hover: 'hover:bg-orange-600',
    ring: 'ring-orange-300',
    resultColor: 'text-orange-500',
    resultBg: 'bg-orange-50 border-orange-100',
  },
  {
    label: 'INVENTÉ',
    value: 'Inventé',
    bg: 'bg-rose-500',
    hover: 'hover:bg-rose-600',
    ring: 'ring-rose-300',
    resultColor: 'text-rose-500',
    resultBg: 'bg-rose-50 border-rose-100',
  },
]

function getCategoryStyle(categoryValue) {
  return CATEGORIES.find((c) => c.value === categoryValue) || CATEGORIES[0]
}

function getScoreData(score) {
  if (score === 5) return { emoji: '🏆', message: "Parfait ! Tu es un vrai détecteur d'hallucinations IA !" }
  if (score === 4) return { emoji: '🌟', message: 'Excellent ! Tu es presque imbattable !' }
  if (score === 3) return { emoji: '💪', message: 'Bien joué ! Encore un peu de pratique !' }
  if (score === 2) return { emoji: '📚', message: 'Pas mal, mais tu peux faire mieux !' }
  return { emoji: '🎯', message: "Continue à t'entraîner, tu vas y arriver !" }
}

export default function QuizScreen({ onBackToLesson, onBack }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState([])
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [showScore, setShowScore] = useState(false)

  const currentQuestion = questions[currentIndex]
  const isCorrect = selectedAnswer === currentQuestion?.category

  const handleAnswer = (value) => {
    if (showFeedback) return
    const correct = value === currentQuestion.category
    setSelectedAnswer(value)
    setAnswers((prev) => [...prev, { isCorrect: correct }])
    if (correct) setScore((s) => s + 1)
    setShowFeedback(true)
  }

  const handleNext = () => {
    setShowFeedback(false)
    setSelectedAnswer(null)
    if (currentIndex === questions.length - 1) {
      setShowScore(true)
    } else {
      setCurrentIndex((i) => i + 1)
    }
  }

  const handleRestart = () => {
    setCurrentIndex(0)
    setScore(0)
    setAnswers([])
    setSelectedAnswer(null)
    setShowFeedback(false)
    setShowScore(false)
  }

  /* ────────────────── ÉCRAN SCORE ────────────────── */
  if (showScore) {
    const { emoji, message } = getScoreData(score)
    return (
      <div className="min-h-screen bg-[#F472B6] flex items-center justify-center px-4 py-8">
        <motion.div
          initial={{ scale: 0.85, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.175, 0.885, 0.32, 1.275] }}
          className="w-full max-w-md"
        >
          <div className="bg-[#EDD898] rounded-3xl p-8 shadow-2xl text-center">
            {/* Emoji & Score */}
            <div className="text-6xl mb-3">{emoji}</div>
            <p className="font-anton text-[#8B7340] text-xs uppercase tracking-[0.4em] mb-1">
              Ton score
            </p>
            <p className="font-anton text-[#7A6428] leading-none mb-1">
              <span className="text-8xl">{score}</span>
              <span className="text-4xl">/5</span>
            </p>
            <p className="font-nunito text-[#8B7340] text-base mb-7">{message}</p>

            {/* Récapitulatif par question */}
            <div className="space-y-2 mb-8 text-left">
              {questions.map((q, i) => {
                const correct = answers[i]?.isCorrect
                return (
                  <div key={q.id} className="flex items-center gap-3 bg-white/40 rounded-xl px-4 py-2">
                    <span className="text-lg shrink-0">{correct ? '✅' : '❌'}</span>
                    <p className="font-nunito text-[#7A6428] text-xs leading-tight line-clamp-2">
                      {q.statement}
                    </p>
                  </div>
                )
              })}
            </div>

            {/* Boutons */}
            <button
              onClick={handleRestart}
              className="w-full bg-[#F472B6] text-white font-anton text-xl uppercase tracking-wider py-4 rounded-full hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg mb-3"
            >
              Refaire le niveau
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
          </div>
        </motion.div>
      </div>
    )
  }

  /* ────────────────── ÉCRAN QUIZ ────────────────── */
  const progress = (currentIndex / questions.length) * 100

  return (
    <div className="min-h-screen bg-[#F472B6] flex flex-col">

      {/* Header */}
      <div className="px-6 pt-5 pb-3 flex items-center justify-between max-w-2xl mx-auto w-full">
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
        <div className="bg-white/20 text-white font-nunito font-bold text-sm px-4 py-2 rounded-full">
          {currentIndex + 1}&thinsp;/&thinsp;{questions.length}
        </div>
      </div>

      {/* Barre de progression */}
      <div className="px-6 max-w-2xl mx-auto w-full mb-6">
        <div className="bg-white/25 rounded-full h-2 overflow-hidden">
          <motion.div
            className="bg-white rounded-full h-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Contenu principal */}
      <div className="flex-1 flex flex-col justify-center px-4 pb-8 max-w-2xl mx-auto w-full">

        {/* Label question */}
        <p className="font-anton text-white/55 text-xs uppercase tracking-[0.4em] mb-3">
          Question #{currentIndex + 1}
        </p>

        {/* Carte de l'affirmation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ x: 70, opacity: 0, rotate: 1.5 }}
            animate={{ x: 0, opacity: 1, rotate: 0 }}
            exit={{ x: -70, opacity: 0, rotate: -1.5 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="bg-[#EDD898] rounded-3xl px-8 py-9 shadow-xl mb-8"
          >
            {/* Déco coin */}
            <div className="flex items-center gap-2 mb-5">
              <div className="w-2 h-2 rounded-full bg-[#C9AC56]" />
              <div className="w-2 h-2 rounded-full bg-[#C9AC56]" />
              <div className="w-2 h-2 rounded-full bg-[#C9AC56]" />
            </div>
            <p className="font-nunito text-[#5C4A1A] text-lg md:text-xl lg:text-2xl leading-relaxed">
              «&thinsp;{currentQuestion.statement}&thinsp;»
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Instruction */}
        <p className="font-nunito text-white/60 text-xs uppercase tracking-widest text-center mb-4">
          C'est vrai, plausible ou inventé ?
        </p>

        {/* Boutons de réponse */}
        <div className="grid grid-cols-3 gap-3">
          {CATEGORIES.map(({ label, value, bg, hover, ring }) => (
            <button
              key={value}
              onClick={() => handleAnswer(value)}
              className={`${bg} ${hover} text-white font-anton text-base md:text-lg uppercase tracking-wide py-4 px-2 rounded-2xl hover:scale-105 active:scale-95 transition-all duration-150 shadow-lg focus:outline-none focus:ring-4 ${ring}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ── MODAL FEEDBACK ── */}
      <AnimatePresence>
        {showFeedback && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/55 flex items-end md:items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 80, opacity: 0 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="bg-white rounded-3xl p-7 w-full max-w-lg shadow-2xl"
            >
              {/* En-tête résultat */}
              <div className="flex items-center gap-4 mb-5">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0 ${
                    isCorrect ? 'bg-emerald-100' : 'bg-rose-100'
                  }`}
                >
                  {isCorrect ? '✅' : '❌'}
                </div>
                <div>
                  <h3
                    className={`font-anton text-2xl md:text-3xl ${
                      isCorrect ? 'text-emerald-600' : 'text-rose-500'
                    }`}
                  >
                    {isCorrect ? 'Bonne réponse !' : 'Pas tout à fait...'}
                  </h3>
                  {!isCorrect && (
                    <p className="font-nunito text-gray-500 text-sm mt-0.5">
                      La bonne réponse était :{' '}
                      <span
                        className={`font-bold ${getCategoryStyle(currentQuestion.category).resultColor}`}
                      >
                        {currentQuestion.category.toUpperCase()}
                      </span>
                    </p>
                  )}
                </div>
              </div>

              {/* Explication */}
              <div
                className={`rounded-2xl p-4 mb-6 border ${
                  isCorrect
                    ? 'bg-emerald-50 border-emerald-100'
                    : 'bg-rose-50 border-rose-100'
                }`}
              >
                <p className="font-nunito text-gray-700 text-sm md:text-base leading-relaxed">
                  {currentQuestion.explanation}
                </p>
              </div>

              {/* Bouton suivant */}
              <button
                onClick={handleNext}
                className="w-full bg-[#F472B6] text-white font-anton text-xl uppercase tracking-wider py-4 rounded-full hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg"
              >
                {currentIndex === questions.length - 1
                  ? 'Voir mon score 🏆'
                  : 'Question suivante →'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
