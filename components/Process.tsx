"use client";

import { motion } from "framer-motion";

const STEPS = [
  {
    time: "00:00",
    title: "Estratégia",
    text: "Entendemos seus objetivos e definimos a melhor abordagem visual para sua marca.",
  },
  {
    time: "00:15",
    title: "Captação",
    text: "Filmagem com equipamentos profissionais, drones e direção de cena no local.",
  },
  {
    time: "02:40",
    title: "Pós-Produção",
    text: "Edição cinematográfica, color grading e motion graphics focados em impacto.",
  },
  {
    time: "04:10",
    title: "Entrega",
    text: "Material final otimizado para gerar autoridade, confiança e conversão.",
  },
];

export default function Process() {
  return (
    <section className="section bg-[var(--color-ink-soft)]">
      <div className="shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <span className="eyebrow">Nosso processo</span>
          <h2 className="font-display mt-6 text-4xl leading-[1.05] text-[var(--color-paper)] sm:text-5xl">
            Como transformamos sua marca — do roteiro à entrega final.
          </h2>
        </motion.div>

        <div className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          <div
            className="absolute left-0 right-0 top-[13px] hidden h-px bg-[var(--color-line)] md:block"
            aria-hidden="true"
          />
          {STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative"
            >
              <div className="flex items-center gap-3">
                <span
                  className="relative z-10 h-[13px] w-[13px] shrink-0 rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-ink-soft)]"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs tracking-[0.2em] text-[var(--color-accent)]">
                  {step.time}
                </span>
              </div>
              <h3 className="font-display mt-5 text-2xl tracking-wide text-[var(--color-paper)]">
                {step.title}
              </h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--color-muted)]">
                {step.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
