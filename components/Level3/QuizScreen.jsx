'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import questions from '@/data/level3.json'

function getScoreData(score) {
  if (score === 5) return { emoji: '🔍🏆', message: 'Incroyable ! Tu es un vrai détective de l\'info !' }
  if (score === 4) return { emoji: '🌟', message: 'Excellent ! Tu sais déjà repérer les sources fiables !' }
  if (score === 3) return { emoji: '💪', message: 'Bon instinct ! Continue à affiner ta méthode !' }
  if (score === 2) return { emoji: '📚', message: 'Les fausses sources te piègent encore... Continue !' }
  return { emoji: '🎯', message: 'Continue à t\'entraîner, le détective sommeille en toi !' }
}

// Option labels A B C D
const OPTION_LETTERS = ['A', 'B', 'C', 'D']

export default function QuizScreen({ onBackToLesson, onBack }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState([])
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [showScore, setShowScore] = useState(false)

  const currentQuestion = questions[currentIndex]
  const isCorrect = selectedOptionIndex === currentQuestion?.correctOptionIndex

  const handleAnswer = (optionIndex) => {
    if (showFeedback) return
    const correct = optionIndex === currentQuestion.correctOptionIndex
    setSelectedOptionIndex(optionIndex)
    setAnswers((prev) => [...prev, { isCorrect: correct }])
    if (correct) setScore((s) => s + 1)
    setShowFeedback(true)
  }

  const handleNext = () => {
    setShowFeedback(false)
    setSelectedOptionIndex(null)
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
    setSelectedOptionIndex(null)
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
            <div className="text-5xl mb-3">{emoji}</div>
            <p className="font-anton text-[#8B7340] text-xs uppercase tracking-[0.4em] mb-1">
              Ton score
            </p>
            <p className="font-anton text-[#7A6428] leading-none mb-1">
              <span className="text-8xl">{score}</span>
              <span className="text-4xl">/5</span>
            </p>
            <p className="font-nunito text-[#8B7340] text-base mb-7">{message}</p>

            {/* Récapitulatif */}
            <div className="space-y-2 mb-8 text-left">
              {questions.map((q, i) => {
                const correct = answers[i]?.isCorrect
                return (
                  <div
                    key={q.id}
                    className="flex items-center gap-3 bg-white/40 rounded-xl px-4 py-2"
                  >
                    <span className="text-lg shrink-0">{correct ? '✅' : '❌'}</span>
                    <p className="font-nunito text-[#7A6428] text-xs leading-tight line-clamp-2">
                      {q.statement}
                    </p>
                  </div>
                )
              })}
            </div>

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
      <div className="px-6 max-w-2xl mx-auto w-full mb-5">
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
      <div className="flex-1 px-4 pb-8 max-w-2xl mx-auto w-full overflow-y-auto">

        {/* Label question */}
        <p className="font-anton text-white/55 text-xs uppercase tracking-[0.4em] mb-3">
          Question #{currentIndex + 1}
        </p>

        {/* Carte — Affirmation de l'IA */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -60, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {/* Statement */}
            <div className="bg-[#EDD898] rounded-2xl px-6 py-5 shadow-lg mb-5">
              <p className="font-nunito text-[#8B7340] text-xs uppercase tracking-widest font-bold mb-2">
                🤖 Affirmation de l'IA
              </p>
              <p className="font-nunito text-[#5C4A1A] text-base md:text-lg leading-relaxed">
                «&thinsp;{currentQuestion.statement}&thinsp;»
              </p>
            </div>

            {/* Instruction */}
            <p className="font-nunito text-white/65 text-xs uppercase tracking-widest text-center mb-4">
              Quel lien vas-tu ouvrir pour vérifier ?
            </p>

            {/* Options — style onglets navigateur */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  className="w-full bg-[#EDD898] rounded-2xl border border-amber-800/10 px-5 py-4 text-left hover:bg-white hover:shadow-lg active:scale-[0.98] transition-all duration-150 group"
                >
                  <div className="flex items-center gap-3">
                    {/* Badge lettre */}
                    <div className="shrink-0 w-9 h-9 rounded-xl bg-amber-900/10 font-anton text-[#8B7340] text-sm flex items-center justify-center group-hover:bg-[#F472B6]/20 transition-colors">
                      {OPTION_LETTERS[i]}
                    </div>
                    {/* Texte de l'option */}
                    <p className="font-nunito text-[#5C4A1A] text-sm md:text-base leading-snug flex-1">
                      {option}
                    </p>
                    {/* Flèche hover */}
                    <span className="shrink-0 text-[#C9AC56] text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      →
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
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
              {/* Résultat */}
              <div className="flex items-center gap-4 mb-4">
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
                    {isCorrect ? 'Bonne source !' : 'Mauvaise piste !'}
                  </h3>
                  {!isCorrect && currentQuestion && (
                    <p className="font-nunito text-gray-500 text-xs mt-1 leading-snug">
                      La meilleure source :{' '}
                      <span className="font-bold text-emerald-600">
                        {OPTION_LETTERS[currentQuestion.correctOptionIndex]} —{' '}
                        {currentQuestion.options[currentQuestion.correctOptionIndex]}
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
