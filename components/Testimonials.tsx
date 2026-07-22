"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

/**
 * Depoimentos de exemplo — substitua pelos depoimentos reais dos seus
 * clientes antes de publicar. Mantive o formato genérico (segmento, sem
 * nome de empresa) exatamente por isso.
 */
const TESTIMONIALS = [
  {
    quote:
      "O vídeo institucional que a Aether produziu mudou a forma como nossos clientes enxergam a empresa. Percebemos mais confiança já nas primeiras reuniões.",
    author: "Diretora comercial",
    segment: "Rede de academias — Feira de Santana",
  },
  {
    quote:
      "As imagens aéreas do nosso empreendimento ficaram acima do que qualquer concorrente estava usando. Vendemos as últimas unidades mais rápido do que o previsto.",
    author: "Sócio-diretor",
    segment: "Incorporadora imobiliária",
  },
  {
    quote:
      "Time profissional do início ao fim: entendeu o briefing, cumpriu o prazo e entregou um site que realmente converte visitante em orçamento.",
    author: "Fundadora",
    segment: "E-commerce de moda",
  },
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="section bg-[var(--color-ink-soft)]">
      <div className="shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <span className="eyebrow">Prova social</span>
          <h2 className="font-display mt-6 text-4xl leading-[1.05] text-[var(--color-paper)] sm:text-5xl">
            O que dizem sobre trabalhar com a Aether.
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((item, i) => (
            <motion.figure
              key={item.author}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="panel flex h-full flex-col justify-between gap-8 p-8"
            >
              <Quote
                className="text-[var(--color-accent)]"
                size={28}
                aria-hidden="true"
              />
              <blockquote className="text-[0.98rem] leading-relaxed text-[var(--color-paper)]/90">
                "{item.quote}"
              </blockquote>
              <figcaption className="border-t border-[var(--color-line)] pt-5">
                <div className="font-display text-lg tracking-wide text-[var(--color-paper)]">
                  {item.author}
                </div>
                <div className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--color-muted)]">
                  {item.segment}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
