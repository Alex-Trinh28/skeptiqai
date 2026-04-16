'use client'
import { useState } from 'react'
import LessonScreen from './LessonScreen'
import QuizScreen from './QuizScreen'

export default function Level3({ onBack }) {
  const [screen, setScreen] = useState('lesson')

  return screen === 'lesson'
    ? <LessonScreen onStart={() => setScreen('quiz')} onBack={onBack} />
    : <QuizScreen onBackToLesson={() => setScreen('lesson')} onBack={onBack} />
}
