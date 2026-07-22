"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

const POINTS = [
  "Captação em 4K com equipamentos profissionais",
  "Direção criativa e roteiro pensados para conversão",
  "Pilotos de drone certificados e licenciados",
  "Entrega ágil, sem abrir mão do acabamento premium",
];

export default function About() {
  return (
    <section id="sobre" className="section">
      <div className="shell grid gap-14 md:grid-cols-[1.1fr_0.9fr] md:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow">Sobre a Aether</span>
          <h2 className="font-display mt-6 text-4xl leading-[1.05] text-[var(--color-paper)] sm:text-5xl">
            Excelência visual, estratégia e resultado real.
          </h2>
          <p className="mt-7 max-w-xl text-[var(--color-muted)] leading-loose">
            A Aether Studios nasceu em {siteConfig.location} com a missão de
            elevar o padrão visual das empresas da região através de
            produções audiovisuais de alto nível, filmagens aéreas
            cinematográficas e experiências digitais modernas.
          </p>
          <p className="mt-5 max-w-xl text-[var(--color-muted)] leading-loose">
            Não entregamos apenas vídeos bonitos: entregamos materiais
            pensados para gerar credibilidade, aumentar a percepção de valor
            da sua marca e colocá-la à frente da concorrência.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="panel flex flex-col gap-5 p-8 md:p-10"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
            Check-list de produção
          </span>
          <ul className="flex flex-col gap-4">
            {POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span className="text-[var(--color-paper)]/90 leading-relaxed">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
