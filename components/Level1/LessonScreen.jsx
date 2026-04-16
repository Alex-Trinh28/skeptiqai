export default function LessonScreen({ onStart, onBack }) {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">

      {/* ── LEFT COLUMN — contenu (fond rose) ── */}
      <div className="flex-1 bg-[#F472B6] flex flex-col justify-center px-8 py-12 md:px-12 lg:px-16 xl:px-20">

        {/* Retour au menu */}
        {onBack && (
          <button
            onClick={onBack}
            className="self-start font-nunito text-white/55 text-sm hover:text-white transition-colors mb-6"
          >
            ← Retour au menu
          </button>
        )}

        {/* Badge niveau */}
        <p className="font-nunito text-white/60 text-xs font-bold tracking-[0.4em] uppercase mb-5">
          SkeptiqAI — Niveau 1
        </p>

        {/* Titre principal */}
        <h1 className="font-anton text-white text-4xl md:text-5xl xl:text-6xl uppercase leading-[1.05] mb-8">
          L'IA ne sait rien...<br />
          mais elle parle<br />
          très bien !
        </h1>

        {/* Texte d'introduction */}
        <div className="space-y-4 mb-8 max-w-lg">
          <p className="font-nunito text-white/90 text-sm md:text-base leading-relaxed">
            Imagine l'IA comme le{' '}
            <strong className="text-white">clavier prédictif</strong> de ton
            téléphone, mais sous stéroïdes. Elle n'a pas de "cerveau" et ne
            fouille pas dans une encyclopédie. Son seul but, c'est de{' '}
            <strong className="text-white">deviner le mot suivant</strong>, en
            s'inspirant de milliards de textes qu'elle a avalés.
          </p>
          <p className="font-nunito text-white/90 text-sm md:text-base leading-relaxed">
            Le piège ? L'IA adore te faire plaisir. Elle préférera toujours{' '}
            <strong className="text-white">inventer une information plausible</strong>{' '}
            plutôt que d'avouer qu'elle ne sait pas.
          </p>
        </div>

        {/* Encart mission */}
        <div className="bg-black/10 rounded-2xl p-5 mb-9 max-w-lg">
          <p className="font-nunito text-white font-bold text-xs uppercase tracking-widest mb-4">
            🎯 Ta mission — classer chaque affirmation :
          </p>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="shrink-0 bg-emerald-500 text-white font-anton text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                Vrai
              </span>
              <span className="font-nunito text-white/90 text-sm">
                C'est un fait prouvé.
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="shrink-0 bg-orange-500 text-white font-anton text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                Plausible
              </span>
              <span className="font-nunito text-white/90 text-sm">
                Ça a l'air vrai, ça pourrait l'être, mais on n'a aucune preuve.
                Méfiance !
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="shrink-0 bg-rose-500 text-white font-anton text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                Inventé
              </span>
              <span className="font-nunito text-white/90 text-sm">
                C'est une hallucination totale, un mensonge très bien habillé.
              </span>
            </div>
          </div>
        </div>

        {/* Bouton CTA */}
        <button
          onClick={onStart}
          className="self-start font-anton text-lg uppercase tracking-wider bg-[#EDD898] text-[#7A6428] px-9 py-4 rounded-full hover:scale-105 hover:brightness-105 active:scale-95 transition-all duration-200 shadow-xl"
        >
          Commencer le Quiz →
        </button>
      </div>

      {/* ── RIGHT COLUMN — bulles de pensée (fond beige) ── */}
      <div className="hidden md:block md:w-5/12 lg:w-2/5 bg-[#EDD898] relative overflow-hidden">
        {/* Grande bulle — coin haut-droite, partiellement hors cadre */}
        <div
          className="absolute bg-white rounded-full"
          style={{ width: '68%', aspectRatio: '1', top: '-10%', right: '-8%' }}
        />
        {/* Bulle moyenne */}
        <div
          className="absolute bg-white rounded-full"
          style={{ width: '27%', aspectRatio: '1', top: '54%', right: '26%' }}
        />
        {/* Petite bulle */}
        <div
          className="absolute bg-white rounded-full"
          style={{ width: '13%', aspectRatio: '1', top: '70%', right: '20%' }}
        />
      </div>
    </div>
  )
}
