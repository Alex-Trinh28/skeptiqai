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
          SkeptiqAI — Niveau 2
        </p>

        {/* Titre principal */}
        <h1 className="font-anton text-white text-4xl md:text-5xl xl:text-6xl uppercase leading-[1.05] mb-8">
          L'arnaque<br />
          de l'expert !
        </h1>

        {/* Texte d'introduction */}
        <div className="space-y-4 mb-8 max-w-lg">
          <p className="font-nunito text-white/90 text-sm md:text-base leading-relaxed">
            Tu te souviens que l'IA déteste avouer qu'elle ne sait pas ? Pour te
            convaincre que son information est vraie, elle a une technique
            redoutable : elle{' '}
            <strong className="text-white">invente des sources</strong>.
          </p>
          <p className="font-nunito text-white/90 text-sm md:text-base leading-relaxed">
            L'IA est capable de te fournir des{' '}
            <strong className="text-white">liens web qui mènent vers des pages d'erreur</strong>{' '}
            (404), d'inventer des noms de magazines scientifiques qui n'existent
            pas, ou de créer de fausses citations d'experts réels. On appelle ça
            des <strong className="text-white">Sources Fantômes</strong>. 👻
          </p>
        </div>

        {/* Encart mission */}
        <div className="bg-black/10 rounded-2xl p-5 mb-9 max-w-lg">
          <p className="font-nunito text-white font-bold text-xs uppercase tracking-widest mb-4">
            🎯 Ta mission — la source est vraie ou inventée ?
          </p>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="shrink-0 bg-emerald-500 text-white font-anton text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                Vraie Source
              </span>
              <span className="font-nunito text-white/90 text-sm">
                Le lien ou le livre existe vraiment.
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="shrink-0 bg-rose-500 text-white font-anton text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                Source Fantôme
              </span>
              <span className="font-nunito text-white/90 text-sm">
                L'IA a tout inventé pour avoir l'air intelligente.
              </span>
            </div>
          </div>
        </div>

        {/* Bouton CTA */}
        <button
          onClick={onStart}
          className="self-start font-anton text-lg uppercase tracking-wider bg-[#EDD898] text-[#7A6428] px-9 py-4 rounded-full hover:scale-105 hover:brightness-105 active:scale-95 transition-all duration-200 shadow-xl"
        >
          Chasser les Fantômes →
        </button>
      </div>

      {/* ── RIGHT COLUMN — bulles de pensée (fond beige) ── */}
      <div className="hidden md:block md:w-5/12 lg:w-2/5 bg-[#EDD898] relative overflow-hidden">
        <div
          className="absolute bg-white rounded-full"
          style={{ width: '68%', aspectRatio: '1', top: '-10%', right: '-8%' }}
        />
        <div
          className="absolute bg-white rounded-full"
          style={{ width: '27%', aspectRatio: '1', top: '54%', right: '26%' }}
        />
        <div
          className="absolute bg-white rounded-full"
          style={{ width: '13%', aspectRatio: '1', top: '70%', right: '20%' }}
        />
      </div>
    </div>
  )
}
