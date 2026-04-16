import { Anton, Nunito } from 'next/font/google'
import './globals.css'

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
})

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
})

export const metadata = {
  title: 'SkeptiqAI',
  description: "Apprends à vérifier les réponses de l'IA",
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={`${anton.variable} ${nunito.variable}`}>
        {children}
      </body>
    </html>
  )
}
