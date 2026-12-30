const MODES = [
  { id: 'focus', label: 'Foco', active: true },
  { id: 'shortBreak', label: 'Pausa curta', active: false },
  { id: 'longBreak', label: 'Pausa longa', active: false },
];

export function TimerPreview() {
  return (
    <section
      aria-label="Prévia visual do timer Pomodoro"
      className="bg-focus shadow-card rounded-card p-5 text-white sm:p-7"
    >
      <div className="flex flex-wrap justify-center gap-2 text-caption font-semibold">
        {MODES.map((mode) => (
          <span
            key={mode.id}
            className={
              mode.active
                ? 'bg-focus-strong rounded-pill px-3 py-1.5'
                : 'rounded-pill px-3 py-1.5 text-white/80'
            }
          >
            {mode.label}
          </span>
        ))}
      </div>

      <p className="text-timer mt-8 text-center font-bold tabular-nums">25:00</p>

      <div className="mt-8 flex items-center justify-center">
        <span className="bg-surface/95 text-focus rounded-pill inline-flex items-center gap-2 px-7 py-3 text-body font-bold uppercase tracking-wider shadow-soft">
          Iniciar
        </span>
      </div>

      <p className="text-caption mt-6 text-center text-white/80">
        Prévia visual — o timer chega em breve.
      </p>
    </section>
  );
}
