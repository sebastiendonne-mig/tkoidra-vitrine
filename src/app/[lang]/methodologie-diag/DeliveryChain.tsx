export interface DeliveryChainDict {
  title: string;
  intro: string;
  legendDecide: string;
  legendAgent: string;
  steps: { title: string; text: string; skill?: string; decision?: string }[];
  note: string;
}

const DECIDE = "border-accent bg-accent text-navy";
const AGENT = "border-slate-500 bg-slate-950 text-slate-300";

// Frise des étapes de livraison : verticale par défaut, horizontale à partir de lg.
// Cercle plein = décision de Sébastien, toujours doublée d'un libellé (pas seulement la couleur).
export function DeliveryChain({ t }: { t: DeliveryChainDict }) {
  return (
    <div className="space-y-8 border-t border-slate-800 pt-10">
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-100 sm:text-xl">{t.title}</h3>
        <p className="max-w-3xl text-sm leading-7 text-slate-300">{t.intro}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-slate-300">
          <li className="flex items-center gap-2">
            <span aria-hidden className={`h-3 w-3 rounded-full border ${DECIDE}`} />
            {t.legendDecide}
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden className={`h-3 w-3 rounded-full border ${AGENT}`} />
            {t.legendAgent}
          </li>
        </ul>
      </div>

      <ol className="grid gap-8 lg:grid-cols-6 lg:gap-4">
        {t.steps.map((step, i) => (
          <li key={step.title} className="relative flex gap-4 lg:flex-col lg:gap-3">
            {i < t.steps.length - 1 && (
              <span
                aria-hidden
                className="absolute -bottom-8 left-5 top-10 w-px bg-accent/30 lg:-right-4 lg:bottom-auto lg:left-10 lg:top-5 lg:h-px lg:w-auto"
              />
            )}
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${
                step.decision ? DECIDE : AGENT
              }`}
            >
              {i + 1}
            </span>
            <div className="min-w-0 space-y-1.5">
              {/* Ligne réservée en horizontal pour aligner les titres des six étapes. */}
              <p
                aria-hidden={step.decision ? undefined : true}
                className={`text-xs font-bold uppercase tracking-wider text-accent-hover lg:min-h-4 ${
                  step.decision ? "" : "hidden lg:block"
                }`}
              >
                {step.decision}
              </p>
              <h4 className="text-sm font-bold text-slate-100">{step.title}</h4>
              <p className="text-sm leading-6 text-slate-400">{step.text}</p>
              {step.skill && (
                <code className="inline-block rounded-md border border-slate-700 bg-slate-800/60 px-2 py-0.5 font-mono text-xs text-slate-300">
                  {step.skill}
                </code>
              )}
            </div>
          </li>
        ))}
      </ol>

      <p className="max-w-3xl text-xs leading-6 text-slate-400">{t.note}</p>
    </div>
  );
}
