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
          SkeptiqAI — Niveau 3
        </p>

        {/* Titre */}
        <h1 className="font-anton text-white text-4xl md:text-5xl xl:text-6xl uppercase leading-[1.05] mb-8">
          La lecture<br />
          latérale !
        </h1>

        {/* Texte d'introduction */}
        <div className="space-y-4 mb-8 max-w-lg">
          <p className="font-nunito text-white/90 text-sm md:text-base leading-relaxed">
            Tu as un doute sur une info de l'IA ? Surtout, ne lui demande jamais{' '}
            <strong className="text-white">"Es-tu sûre ?"</strong>. L'IA va
            juste s'excuser et t'inventer un autre mensonge tout aussi
            convaincant !
          </p>
          <p className="font-nunito text-white/90 text-sm md:text-base leading-relaxed">
            La vraie technique des pros, c'est la{' '}
            <strong className="text-white">Lecture Latérale</strong>. Au lieu
            de rester sur la même page, tu dois ouvrir un nouvel onglet et
            chercher ce que{' '}
            <strong className="text-white">les autres en disent</strong>.
          </p>
          <p className="font-nunito text-white/90 text-sm md:text-base leading-relaxed">
            Mais attention : toutes les sources ne se valent pas ! Il faut
            trouver la{' '}
            <strong className="text-white">source primaire</strong> (celle qui
            est à l'origine de l'info) ou un{' '}
            <strong className="text-white">média ultra-fiable et reconnu</strong>.
          </p>
        </div>

        {/* Encart mission */}
        <div className="bg-black/10 rounded-2xl p-5 mb-9 max-w-lg">
          <p className="font-nunito text-white font-bold text-xs uppercase tracking-widest mb-4">
            🎯 Ta mission — trouve l'unique lien fiable parmi 4 options :
          </p>
          <div className="space-y-2.5">
            <div className="flex items-start gap-3">
              <span className="shrink-0 bg-emerald-500 text-white font-anton text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                Fiable
              </span>
              <span className="font-nunito text-white/90 text-sm">
                Source primaire ou grand média reconnu.
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="shrink-0 bg-rose-500 text-white font-anton text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                À éviter
              </span>
              <span className="font-nunito text-white/90 text-sm">
                Rumeur, biais, compte non-officiel ou lien douteux.
              </span>
            </div>
          </div>
        </div>

        {/* Bouton CTA */}
        <button
          onClick={onStart}
          className="self-start font-anton text-lg uppercase tracking-wider bg-[#EDD898] text-[#7A6428] px-9 py-4 rounded-full hover:scale-105 hover:brightness-105 active:scale-95 transition-all duration-200 shadow-xl"
        >
          Devenir Détective →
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
