const ITEMS = [
  "Filmagem com Drone",
  "Produção Cinematográfica",
  "Vídeo Institucional",
  "Color Grading",
  "Sites de Alta Conversão",
  "Branding Estratégico",
  "Motion Graphics",
  "Cobertura de Eventos",
];

export default function MarqueeStrip() {
  const loop = [...ITEMS, ...ITEMS];

  return (
    <div
      className="marquee-strip relative overflow-hidden border-y border-[var(--color-line)] bg-[var(--color-ink-soft)] py-5"
      aria-hidden="true"
    >
      <div className="marquee-track">
        {loop.map((item, i) => (
          <div key={i} className="flex items-center gap-4 px-6">
            <span className="font-display whitespace-nowrap text-lg tracking-wide text-[var(--color-paper)]/70 md:text-xl">
              {item}
            </span>
            <span className="text-[var(--color-accent)]">✷</span>
          </div>
        ))}
      </div>
    </div>
  );
}
