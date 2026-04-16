const LEVELS = [
  {
    number: 1,
    emoji: '🤖',
    title: "L'IA ne sait rien... mais elle parle très bien !",
    description:
      "Apprends à classer les affirmations de l'IA en Vrai, Plausible ou Inventé.",
    tag: '3 catégories • 5 questions',
  },
  {
    number: 2,
    emoji: '👻',
    title: 'La Chasse aux Fantômes',
    description:
      "Débusque les Sources Fantômes inventées par l'IA pour avoir l'air intelligente.",
    tag: '2 catégories • 5 questions',
  },
  {
    number: 3,
    emoji: '🔍',
    title: 'Le Réflexe du Détective',
    description:
      'Maîtrise la Lecture Latérale et identifie la seule source vraiment fiable.',
    tag: '4 options • 5 questions',
  },
  {
    number: 4,
    emoji: '🏆',
    title: 'Le Boss Final — Le Surligneur de la Vérité',
    description:
      "Analyse un post viral phrase par phrase avec tes surligneurs Vrai / Plausible / Inventé.",
    tag: '3 surligneurs • 4 phrases',
  },
]

export default function HomePage({ onSelectLevel }) {
  return (
    <div className="min-h-screen bg-[#F472B6] flex flex-col items-center justify-center px-6 py-16 relative overflow-hidden">

      {/* Bulles décoratives en arrière-plan */}
      <div
        className="absolute top-0 right-0 bg-white/10 rounded-full pointer-events-none"
        style={{ width: '45vw', aspectRatio: '1', transform: 'translate(25%, -30%)' }}
      />
      <div
        className="absolute bottom-0 left-0 bg-white/10 rounded-full pointer-events-none"
        style={{ width: '30vw', aspectRatio: '1', transform: 'translate(-40%, 40%)' }}
      />

      {/* Header */}
      <div className="text-center mb-12 relative z-10">
        {/* Logo SkeptiqAI */}
        <div className="flex justify-center mb-4">
          <div className="bg-white rounded-2xl px-6 py-4 shadow-xl inline-block">
            <img
              src="/logo.png"
              alt="SkeptiqAI"
              className="h-16 md:h-20 w-auto object-contain"
            />
          </div>
        </div>
        <p className="font-nunito text-white/80 text-base md:text-lg max-w-sm mx-auto leading-relaxed mt-3">
          Entraîne-toi à détecter les mensonges de l'IA !
        </p>
      </div>

      {/* Cartes de niveaux */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full max-w-2xl relative z-10">
        {LEVELS.map((level) => (
          <div
            key={level.number}
            className="bg-[#EDD898] rounded-3xl p-7 shadow-2xl flex flex-col"
          >
            {/* Badge niveau + emoji */}
            <div className="flex items-center justify-between mb-4">
              <span className="font-anton text-[#8B7340] text-xs uppercase tracking-[0.35em]">
                Niveau {level.number}
              </span>
              <span className="text-4xl">{level.emoji}</span>
            </div>

            {/* Titre */}
            <h2 className="font-anton text-[#7A6428] text-xl md:text-2xl uppercase leading-tight mb-3 flex-1">
              {level.title}
            </h2>

            {/* Description */}
            <p className="font-nunito text-[#8B7340] text-sm leading-relaxed mb-2">
              {level.description}
            </p>

            {/* Tag */}
            <p className="font-nunito text-[#C9AC56] text-xs font-bold uppercase tracking-widest mb-5">
              {level.tag}
            </p>

            {/* Bouton */}
            <button
              onClick={() => onSelectLevel(level.number)}
              className="w-full bg-[#F472B6] text-white font-anton text-lg uppercase tracking-wider py-3.5 rounded-full hover:scale-105 hover:brightness-105 active:scale-95 transition-all duration-200 shadow-md"
            >
              Jouer →
            </button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <p className="font-nunito text-white/35 text-xs mt-10 relative z-10">
        4 niveaux disponibles
      </p>
    </div>
  )
}
