'use client'
import { useState } from 'react'
import HomePage from './HomePage'
import Level1 from './Level1'
import Level2 from './Level2'
import Level3 from './Level3'
import Level4 from './Level4'

export default function App() {
  const [currentView, setCurrentView] = useState('home')

  if (currentView === 'level1') {
    return <Level1 onBack={() => setCurrentView('home')} />
  }
  if (currentView === 'level2') {
    return <Level2 onBack={() => setCurrentView('home')} />
  }
  if (currentView === 'level3') {
    return <Level3 onBack={() => setCurrentView('home')} />
  }
  if (currentView === 'level4') {
    return <Level4 onBack={() => setCurrentView('home')} />
  }
  return <HomePage onSelectLevel={(n) => setCurrentView(`level${n}`)} />
}
