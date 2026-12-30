import { FeatureCard } from '@/components/FeatureCard';
import { TimerPreview } from '@/components/TimerPreview';

const FEATURES = [
  {
    title: 'Timer Pomodoro',
    description:
      'Ciclos de foco e pausas curtas ou longas, com configurações de duração e início automático.',
    accentClassName: 'bg-focus',
  },
  {
    title: 'Tarefas do dia',
    description:
      'Organize o que precisa ser feito, estime pomodoros e acompanhe o progresso de cada tarefa.',
    accentClassName: 'bg-short-break',
  },
  {
    title: 'Visitante ou conta',
    description:
      'Use direto no navegador ou crie uma conta para sincronizar tarefas e configurações.',
    accentClassName: 'bg-long-break',
  },
];

export function HomePage() {
  return (
    <div className="from-focus-soft/70 to-background min-h-dvh bg-gradient-to-b via-background">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-gutter py-5">
        <a href="/" className="flex items-center gap-2.5 font-display text-lg font-extrabold">
          <span
            className="bg-focus shadow-soft inline-flex size-9 items-center justify-center rounded-full text-sm text-white"
            aria-hidden="true"
          >
            25
          </span>
          <span>Foco &amp; Tarefas</span>
        </a>
        <span className="rounded-pill border-line bg-surface text-caption text-ink-muted border px-3 py-1 font-semibold">
          Em construção
        </span>
      </header>

      <main className="mx-auto w-full max-w-5xl px-gutter pt-6 pb-section">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <section aria-labelledby="home-title">
            <p className="text-focus text-caption font-bold uppercase tracking-[0.16em]">
              Pomodoro + lista de tarefas
            </p>
            <h1
              id="home-title"
              className="text-display mt-3 max-w-xl font-extrabold text-balance sm:text-5xl"
            >
              Organize suas tarefas e foque no que importa.
            </h1>
            <p className="text-body-lg text-ink-muted mt-5 max-w-xl">
              Um espaço simples para planejar o dia em ciclos de foco. Funciona no modo visitante,
              salvando tudo no navegador, ou com conta para levar seus dados com você.
            </p>
            <p className="text-ink-muted mt-6 text-sm">
              As telas de timer, tarefas e autenticação serão adicionadas nas próximas etapas.
            </p>
          </section>

          <TimerPreview />
        </div>

        <section aria-labelledby="features-title" className="mt-14 sm:mt-20">
          <h2 id="features-title" className="text-title font-extrabold">
            O que vem por aí
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {FEATURES.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </section>
      </main>

      <footer className="border-line border-t">
        <div className="text-caption text-ink-muted mx-auto w-full max-w-5xl px-gutter py-5 text-center sm:text-left">
          Foco &amp; Tarefas — lista de tarefas com timer Pomodoro.
        </div>
      </footer>
    </div>
  );
}
