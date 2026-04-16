export default function LessonScreen({ onStart, onBack }) {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">

      {/* ── LEFT COLUMN ── */}
      <div className="flex-1 bg-[#F472B6] flex flex-col justify-center px-8 py-12 md:px-12 lg:px-16 xl:px-20">

        {/* Retour */}
        {onBack && (
          <button
            onClick={onBack}
            className="self-start font-nunito text-white/55 text-sm hover:text-white transition-colors mb-6"
          >
            ← Retour au menu
          </button>
        )}

        {/* Badge */}
        <p className="font-nunito text-white/60 text-xs font-bold tracking-[0.4em] uppercase mb-5">
          SkeptiqAI — Niveau 4
        </p>

        {/* Titre */}
        <h1 className="font-anton text-white text-4xl md:text-5xl xl:text-6xl uppercase leading-[1.05] mb-3">
          Le Boss Final
        </h1>
        <p className="font-nunito text-white/70 text-sm md:text-base mb-8 max-w-xs">
          Le Surligneur de la Vérité
        </p>

        {/* Intro */}
        <div className="mb-6 max-w-lg">
          <p className="font-nunito text-white/90 text-sm md:text-base leading-relaxed">
            Te voilà arrivé à l'épreuve finale. Tu vas analyser un post viral
            généré par l'IA, <strong className="text-white">phrase par phrase</strong>,
            avec tes surligneurs.
          </p>
        </div>

        {/* Checklist du Survivant */}
        <div className="bg-black/10 rounded-2xl p-5 mb-5 max-w-lg">
          <p className="font-nunito text-white font-bold text-xs uppercase tracking-widest mb-4">
            🗂 Checklist du Survivant :
          </p>
          <div className="space-y-2.5">
            <div className="flex items-start gap-3">
              <span className="shrink-0 bg-emerald-500 text-white font-nunito font-bold text-xs px-2.5 py-1 rounded-full">
                1
              </span>
              <span className="font-nunito text-white/90 text-sm">
                Est-ce un <strong className="text-emerald-200">fait prouvé</strong> ?
                → <span className="font-bold text-white">VRAI</span>
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="shrink-0 bg-orange-500 text-white font-nunito font-bold text-xs px-2.5 py-1 rounded-full">
                2
              </span>
              <span className="font-nunito text-white/90 text-sm">
                Est-ce une <strong className="text-orange-200">affirmation sans preuve claire</strong> ?
                → <span className="font-bold text-white">PLAUSIBLE</span>
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="shrink-0 bg-rose-500 text-white font-nunito font-bold text-xs px-2.5 py-1 rounded-full">
                3
              </span>
              <span className="font-nunito text-white/90 text-sm">
                Est-ce un <strong className="text-rose-200">mensonge ou une source fantôme</strong> ?
                → <span className="font-bold text-white">INVENTÉ</span>
              </span>
            </div>
          </div>
        </div>

        {/* Mission */}
        <div className="bg-white/15 rounded-2xl p-5 mb-9 max-w-lg border border-white/20">
          <p className="font-nunito text-white text-sm leading-relaxed">
            🎯 <strong>Ta mission :</strong> Un post généré par l'IA fait le
            buzz. Sélectionne un surligneur, puis clique sur chaque phrase pour
            la catégoriser. Quand toutes les phrases sont coloriées, clique sur
            "Vérifier mon analyse".
          </p>
        </div>

        {/* CTA */}
        <button
          onClick={onStart}
          className="self-start font-anton text-lg uppercase tracking-wider bg-[#EDD898] text-[#7A6428] px-9 py-4 rounded-full hover:scale-105 hover:brightness-105 active:scale-95 transition-all duration-200 shadow-xl"
        >
          Activer mes Surligneurs →
        </button>
      </div>

      {/* ── RIGHT COLUMN — bulles (fond beige) ── */}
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
