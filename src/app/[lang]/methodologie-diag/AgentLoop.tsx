export interface AgentLoopDict {
  title: string;
  intro: string;
  actors: { code: string; model: string; human: string };
  before: { title: string; text: string; actor: "code" | "model" | "human" }[];
  loop: { title: string; actor: string; steps: string[]; again: string; toolsLabel: string; tools: string[] };
  after: { title: string; text: string; actor: "code" | "model" | "human" }[];
  stopsTitle: string;
  stops: { title: string; text: string }[];
  note: string;
}

const ACTOR = {
  code: "border-slate-500 bg-slate-950 text-slate-300",
  model: "border-accent/60 bg-accent/10 text-accent-hover",
  human: "border-accent bg-accent text-navy",
};

function Box({ t, actors }: { t: AgentLoopDict["before"][number]; actors: AgentLoopDict["actors"] }) {
  return (
    <li className="space-y-2 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
      <span
        className={`inline-block rounded-full border px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-widest ${ACTOR[t.actor]}`}
      >
        {actors[t.actor]}
      </span>
      <h3 className="text-sm font-bold text-slate-100">{t.title}</h3>
      <p className="text-sm leading-6 text-slate-400">{t.text}</p>
    </li>
  );
}

function Arrow() {
  return (
    <div aria-hidden className="flex items-center justify-center text-2xl text-accent">
      <span className="lg:hidden">↓</span>
      <span className="hidden lg:inline">→</span>
    </div>
  );
}

// Schéma de la boucle agentique de Fraud Agent : avant, boucle, après, puis conditions d'arrêt.
// HTML et CSS seuls : aucun JS côté client, lisible dans l'ordre par un lecteur d'écran.
export function AgentLoop({ t, children }: { t: AgentLoopDict; children?: React.ReactNode }) {
  return (
    <section aria-labelledby="agent-loop-title" className="space-y-8">
      <div className="space-y-4">
        <h2
          id="agent-loop-title"
          className="text-2xl font-extrabold tracking-tight text-slate-100 sm:text-3xl"
        >
          {t.title}
        </h2>
        <p className="max-w-3xl text-base leading-8 text-slate-300">{t.intro}</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_auto_1.35fr_auto_1fr] lg:gap-3">
        <ul className="grid content-center gap-4">
          {t.before.map((b) => (
            <Box key={b.title} t={b} actors={t.actors} />
          ))}
        </ul>
        <Arrow />
        <div className="flex flex-col justify-center gap-5 rounded-3xl border-2 border-dashed border-accent/60 bg-accent/5 p-5 sm:p-6">
          <div className="space-y-2">
            <span
              className={`inline-block rounded-full border px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-widest ${ACTOR.model}`}
            >
              {t.loop.actor}
            </span>
            <h3 className="text-lg font-bold text-slate-100">{t.loop.title}</h3>
          </div>
          <ol className="space-y-3">
            {t.loop.steps.map((s, i) => (
              <li key={s} className="flex gap-3 text-sm leading-6 text-slate-300">
                <span
                  aria-hidden
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-accent/50 bg-slate-950 text-xs font-bold text-accent-hover"
                >
                  {i + 1}
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          <p className="flex items-center gap-3 rounded-xl border border-accent/30 bg-slate-950 px-4 py-3 text-sm font-semibold text-accent-hover">
            <span aria-hidden className="text-xl leading-none">
              ↻
            </span>
            {t.loop.again}
          </p>
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">{t.loop.toolsLabel}</p>
            <ul className="flex flex-wrap gap-2">
              {t.loop.tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-1.5 text-xs font-medium text-slate-300"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Arrow />
        <ul className="grid content-center gap-4">
          {t.after.map((b) => (
            <Box key={b.title} t={b} actors={t.actors} />
          ))}
        </ul>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-100">{t.stopsTitle}</h3>
        <ul className="grid gap-6 border-t border-slate-800 pt-5 md:grid-cols-3">
          {t.stops.map((s) => (
            <li key={s.title} className="space-y-1.5">
              <h4 className="text-sm font-bold text-accent-hover">{s.title}</h4>
              <p className="text-sm leading-6 text-slate-400">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <p className="max-w-3xl text-xs leading-6 text-slate-400">{t.note}</p>
      {children}
    </section>
  );
}
